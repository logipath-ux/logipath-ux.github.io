// ============================================================
//  LogiPath: your vacancies and contact details
//  Edit this file with Notepad or any text editor, save it,
//  then upload the whole folder again (see README.txt).
// ============================================================
//
//  HOW TO ADD A VACANCY
//  1. Save the poster image inside the "posters" folder.
//  2. Copy one block from { to } (including the comma after it),
//     paste it ABOVE the first vacancy so the newest shows first,
//     and change the details.
//
//  region   : "Sri Lanka" or "Overseas"
//  mode     : "On-site", "Hybrid" or "Remote"
//  category : "Import / Export", "Freight Forwarding",
//             "Warehouse & Inventory", "Procurement",
//             "Shipping & Port", "Supply Chain" or "Other"
//  closing  : year-month-day, for example "2027-01-31".
//             The vacancy hides itself automatically after this date.
//  apply    : an email, a phone number, or a link starting with https://
//  source   : who published the poster (credit), or leave empty ""
//  poster   : the file path, for example "posters/my-poster.jpg"
//
//  TO REMOVE A VACANCY: delete its whole { ... }, block.
// ============================================================

window.LOGIPATH = {

  // Your public contact details. Leave a value empty ("") to hide that button.
  contact: {
    email: "",
    whatsapp: "",   // with country code, for example "+94771234567"
    linkedin: ""    // for example "https://www.linkedin.com/in/your-name"
  },

  vacancies: [
    {
      id: "1",
      title: "Trainee/ Executive Import Documentation",
      company: "One Team Express pvt",
      location: "Colombo",
      region: "Sri Lanka",
      mode: "On-site",
      category: "Import / Export",
      closing: "2026-12-18",
      apply: "",
      source: "",
      poster: "posters/one-team-express-import-documentation.jpg"
    },

    // Copy a block like the one above and paste it here.

  ]
};
