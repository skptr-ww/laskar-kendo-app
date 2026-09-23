const PROXY_CONFIG = [
  {
    context: [
      "/myApp",
      "/myCrude",
      "/myDashboard",
      "/mainDashboard"
      // "/myColl",
      // "/myInv",
      // "/myCab",
      // "/myCustRpt",
      // "/myVal",
      // "/myMar",
    ],
    target: "http://143.198.209.79:5005",
    secure: false
  }
];


module.exports = PROXY_CONFIG;
