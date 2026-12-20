/*
  Google Apps Script for the RSVP form on the wedding site.

  The site posts these fields (js/main.js sends the form as it is):
    names, attending, travel, accommodation, dietary, speech, message
  Answers are always in English, whatever language the guest reads the
  site in, so the sheet stays easy to sort.

  Each RSVP is one new row, in this column order:
    A date · B names · C attending · D accommodation · E dietary ·
    F message · G travel · H speech
  "travel" (Car / Train) and "speech" (Yes / No) are last so rows saved
  before they were added keep their columns; those rows just have the new
  columns empty. If the sheet has a heading row, add "Travel" as the
  heading of column G and "Speech" as the heading of column H.

  Install or update:
    1. Open the RSVP Google Sheet, then Extensions > Apps Script.
    2. Replace the code there with this file and save.
    3. Deploy > Manage deployments > edit (pencil) the existing web app >
       Version: "New version" > Deploy.
       Editing the existing deployment keeps the same /exec URL, so
       js/main.js needs no change. A brand new deployment gets a new URL,
       which would then have to replace SHEET_ENDPOINT in js/main.js.
*/

function doPost(e) {
  // Two guests sending at the same moment each get their own row
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    const p = e.parameter;

    sheet.appendRow([
      new Date(),
      p.names || "",
      p.attending || "",
      p.accommodation || "",
      p.dietary || "",
      p.message || "",
      p.travel || "",
      p.speech || "",
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ success: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
