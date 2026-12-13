// OVERDRIVE launcher. Opens the game in its own app window using the Edge (or Chrome) engine already on
// the PC, with a private profile so saves are separate from normal browsing. Compiled by build-launcher.ps1.
using System;
using System.Diagnostics;
using System.IO;
using System.Reflection;
using System.Runtime.InteropServices;
using System.Threading;
using System.Windows.Forms;
using Microsoft.Win32;

[assembly: AssemblyTitle("OVERDRIVE")]
[assembly: AssemblyProduct("OVERDRIVE")]
[assembly: AssemblyVersion("1.0.0.0")]

static class Launcher {
  [StructLayout(LayoutKind.Sequential)] struct StickyKeys { public uint Size; public uint Flags; }
  [DllImport("user32.dll", SetLastError = true)] static extern bool SystemParametersInfo(uint action, uint param, ref StickyKeys value, uint ini);
  const uint Get = 0x3A, Set = 0x3B, HotkeyActive = 0x4, ConfirmHotkey = 0x8, StickyOn = 0x1;

  static string FindBrowser() {
    foreach (string exe in new[] { "msedge.exe", "chrome.exe" })
      foreach (RegistryKey root in new[] { Registry.CurrentUser, Registry.LocalMachine })
        using (RegistryKey k = root.OpenSubKey(@"SOFTWARE\Microsoft\Windows\CurrentVersion\App Paths\" + exe)) {
          string p = k == null ? null : k.GetValue(null) as string;
          if (p != null && File.Exists(p.Trim('"'))) return p.Trim('"');
        }
    foreach (Environment.SpecialFolder f in new[] { Environment.SpecialFolder.ProgramFilesX86, Environment.SpecialFolder.ProgramFiles })
      foreach (string rel in new[] { @"Microsoft\Edge\Application\msedge.exe", @"Google\Chrome\Application\chrome.exe" }) {
        string p = Path.Combine(Environment.GetFolderPath(f), rel);
        if (File.Exists(p)) return p;
      }
    return null;
  }

  [STAThread] static void Main() {
    string page = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, @"game\index.html");
    if (!File.Exists(page)) { MessageBox.Show("The \"game\" folder is missing. Keep OVERDRIVE.exe next to it.", "OVERDRIVE"); return; }
    string browser = FindBrowser();
    if (browser == null) { Process.Start(page); return; }

    string profile = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "OVERDRIVE");
    string args = "--app=\"" + new Uri(page).AbsoluteUri + "#app\" --user-data-dir=\"" + profile + "\""
      + " --start-maximized --no-first-run --no-default-browser-check --autoplay-policy=no-user-gesture-required"
      + " --disable-background-mode --disable-background-networking --disable-sync --disable-extensions --force_high_performance_gpu --edge-skip-compat-layer-relaunch";

    bool first;
    using (Mutex one = new Mutex(true, "OVERDRIVE_LAUNCHER", out first)) {
      // Shift is the slide key: tapping it five times would normally pop up the Sticky Keys dialog.
      // Suspend only that shortcut while the game runs, for this session only, and put it back afterwards.
      StickyKeys old = new StickyKeys(); old.Size = (uint)Marshal.SizeOf(typeof(StickyKeys));
      bool changed = first && SystemParametersInfo(Get, old.Size, ref old, 0) && (old.Flags & StickyOn) == 0 && (old.Flags & HotkeyActive) != 0;
      if (changed) { StickyKeys off = old; off.Flags &= ~(HotkeyActive | ConfirmHotkey); SystemParametersInfo(Set, off.Size, ref off, 0); }
      try { using (Process p = Process.Start(new ProcessStartInfo(browser, args) { UseShellExecute = false })) p.WaitForExit(); }
      catch (Exception e) { MessageBox.Show("Could not start the game window.\n\n" + e.Message, "OVERDRIVE"); }
      finally { if (changed) SystemParametersInfo(Set, old.Size, ref old, 0); }
    }
  }
}
