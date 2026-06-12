const statusCodes = [
  // Major 10
  { major: "10",          minor: "1", description: "L1 polarity fault" },
  { major: "Rapid flash LED", minor: "",  description: "W on at power up" },
  { major: "10",          minor: "2", description: "Dissipation System Active, operate blower" },
  { major: "obR",         minor: "",  description: "Firmware install in process" },
  { major: "bEL",         minor: "",  description: "Failed to load, retry firmware install" },
  { major: "12",          minor: "1", description: "W on at power up" },
  { major: "13 (3hr)",    minor: "1", description: "Limit Lockout" },
  { major: "14 (3hr)",    minor: "1", description: "Lockout after 4 consecutive ignition tries" },
  { major: "14 (3hr)",    minor: "2", description: "Flame lost 3 times after 70s of heating" },
  { major: "14 (3hr)",    minor: "3", description: "Lockout - 7 loss of flame events during a heat request" },
  { major: "15 (3hr)",    minor: "1", description: "Lockout - no Blower rpms detected" },
  { major: "15 (3hr)",    minor: "2", description: "Lockout - Failed to reach 300rpm after retry" },
  { major: "17",          minor: "1", description: "BTM communication loss" },
  { major: "21",          minor: "1", description: "24VAC sensed on gas valve when shouldn't be, power reset only" },
  { major: "22",          minor: "1", description: "False flame" },
  { major: "23",          minor: "5", description: "HPS stuck closed" },
  { major: "24",          minor: "1", description: "Fuse fault" },

  // Major 25
  { major: "25", minor: "1", description: "No program." },
  { major: "25", minor: "2", description: "Corrupted program file, reprogram control." },
  { major: "25", minor: "4", description: "Main program invalid, using backup program to operate." },
  { major: "25", minor: "5", description: "Installer settings corrupted." },
  { major: "25", minor: "6", description: "Wrong program, reprogram control." },

  // Major 27
  { major: "27", minor: "2", description: "Program in super plug is missing, not recognized, or corrupted. Remove super plug then retry. If still have 27 code, try a different super plug. If still fails, replace control." },

  // Major 31
  { major: "31", minor: "6", description: "Open High pressure switch - HPS failed to close in 75s when high heat is required" },
  { major: "31", minor: "7", description: "High Heat Only for remainder of current cycle" },
  { major: "32", minor: "2", description: "Open Low pressure switch (LPS)" },
  { major: "33", minor: "1", description: "Main Limit circuit open." },

  // Major 34
  { major: "34", minor: "1", description: "Low heat flame lost before blower on-delay" },
  { major: "34", minor: "5", description: "Ignition fault - lost four consecutive ignition trials" },
  { major: "34", minor: "6", description: "Low heat flame lost after blower on-delay" },
  { major: "34", minor: "7", description: "High heat flame lost before blower on-delay" },
  { major: "34", minor: "8", description: "High heat flame lost after blower on-delay" },

  // Major 41
  { major: "41", minor: "1", description: "No blower RPM at start up" },
  { major: "41", minor: "2", description: "No RPM when blower motor is running" },
  { major: "41", minor: "3", description: "Failed to reach 500rpm at startup" },

  // Major 43
  { major: "43", minor: "1", description: "HPS closed before LPS" },
  { major: "43", minor: "2", description: "Internal control error (1hr)" },

  // Major 45
  { major: "45", minor: "2", description: "GVR relay not closing" },
  { major: "45", minor: "3", description: "Micro EEPROM error (1hr)" },
  { major: "45", minor: "4", description: "Micro loss of Comm." },

  // Major 51
  { major: "51", minor: "1", description: "OAT - Open" },
  { major: "51", minor: "2", description: "OAT - Short" },

  // Major 52
  { major: "52", minor: "1", description: "SAT - Open" },
  { major: "52", minor: "2", description: "SAT - Short" },

  // Major 53
  { major: "53", minor: "1", description: "RAT - Open" },
  { major: "53", minor: "2", description: "RAT - Short" },
];

const menuNavigation = [
  // System Status
  { display: "idL",          description: "Idle / Standby Mode" },
  { display: "HE2",          description: "High Heating Mode" },
  { display: "HE 1",         description: "Low Heating Mode" },
  { display: "CL2",          description: "High Cooling Mode" },
  { display: "CL 1",         description: "Low Cooling Mode" },
  { display: "HPd",          description: "Heat Pump Defrost Mode" },
  { display: "CFn, CF2, CF3",description: "Continuous Fan Mode" },
  { display: "##.#",         description: "Active Status Code" },

  // Main Menu
  { display: "idL, HE,...",  description: "Current System Status" },
  { display: "FLE",          description: "Last 7 faults that occured" },
  { display: "tO",           description: "Temperature Display ON/OFF" },
  { display: "HE",           description: "Heating Blower speed" },
  { display: "CL2, CL",      description: "Cooling & Heat Pump Blwr speed" },
  { display: "CFn",          description: "Continuous Fan speed" },
  { display: "Had",          description: "Heat OFF delay" },
  { display: "Lod",          description: "Cool OFF delay" },
  { display: "HEE",          description: "Heating thermostat type" },
  { display: "CEE",          description: "Cooling thermostat type" },
  { display: "d iF",         description: "Orientation upflow or downflow" },
  { display: "A iF",         description: "CFM display ON/OFF" },
  { display: "oF",           description: "Program # and Software version" },
  { display: "CE",           description: "Component test" },
  { display: "rSE",          description: "Reset All Installer Settings to Factory Defaults" },
];
