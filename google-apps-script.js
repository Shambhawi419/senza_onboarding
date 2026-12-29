// ============================================================
//  SENZA AI — ONBOARDING FORM → GOOGLE DOC + EMAIL
// ============================================================
//
//  SETUP (one-time, takes 2 minutes):
//
//  1. Go to https://script.google.com and click "New project"
//  2. Delete the placeholder code and paste this entire file
//  3. Change YOUR_EMAIL below to your email
//  4. Click "Deploy" → "New deployment"
//  5. Type = "Web app"
//     - Execute as: "Me"
//     - Who has access: "Anyone"
//  6. Click "Deploy", authorize when prompted
//  7. Copy the Web app URL — it looks like:
//     https://script.google.com/macros/s/XXXXX/exec
//  8. Give that URL to Claude to update the form
//
// ============================================================

var YOUR_EMAIL = "shambhawi3249@gmail.com";

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var businessName = data.businessName || "New Client";
    var formName = data.formName || "Onboarding";
    var now = new Date();
    var dateStr = Utilities.formatDate(now, Session.getScriptTimeZone(), "dd MMM yyyy, h:mm a");

    // ---- Create Google Doc ----
    var title = formName + " Onboarding — " + businessName + " — " + Utilities.formatDate(now, Session.getScriptTimeZone(), "dd MMM yyyy");
    var doc = DocumentApp.create(title);
    var body = doc.getBody();

    // Styles
    var titleStyle = {};
    titleStyle[DocumentApp.Attribute.FONT_SIZE] = 22;
    titleStyle[DocumentApp.Attribute.BOLD] = true;
    titleStyle[DocumentApp.Attribute.FONT_FAMILY] = "Georgia";

    var subtitleStyle = {};
    subtitleStyle[DocumentApp.Attribute.FONT_SIZE] = 11;
    subtitleStyle[DocumentApp.Attribute.FOREGROUND_COLOR] = "#888888";
    subtitleStyle[DocumentApp.Attribute.ITALIC] = true;

    var sectionStyle = {};
    sectionStyle[DocumentApp.Attribute.FONT_SIZE] = 16;
    sectionStyle[DocumentApp.Attribute.BOLD] = true;
    sectionStyle[DocumentApp.Attribute.FONT_FAMILY] = "Georgia";
    sectionStyle[DocumentApp.Attribute.FOREGROUND_COLOR] = "#ff5a1f";

    var questionStyle = {};
    questionStyle[DocumentApp.Attribute.FONT_SIZE] = 11;
    questionStyle[DocumentApp.Attribute.BOLD] = true;
    questionStyle[DocumentApp.Attribute.FOREGROUND_COLOR] = "#333333";

    var answerStyle = {};
    answerStyle[DocumentApp.Attribute.FONT_SIZE] = 11;
    answerStyle[DocumentApp.Attribute.BOLD] = false;
    answerStyle[DocumentApp.Attribute.FOREGROUND_COLOR] = "#000000";

    var emptyStyle = {};
    emptyStyle[DocumentApp.Attribute.FONT_SIZE] = 11;
    emptyStyle[DocumentApp.Attribute.ITALIC] = true;
    emptyStyle[DocumentApp.Attribute.FOREGROUND_COLOR] = "#aaaaaa";

    // Title
    var p = body.appendParagraph("Senza AI — " + formName + " Onboarding");
    p.setAttributes(titleStyle);

    p = body.appendParagraph(businessName + "  ·  " + dateStr);
    p.setAttributes(subtitleStyle);

    body.appendParagraph("");

    // Horizontal rule
    body.appendHorizontalRule();
    body.appendParagraph("");

    // Sections
    var sections = data.sections || [];
    for (var s = 0; s < sections.length; s++) {
      var section = sections[s];

      p = body.appendParagraph(section.title);
      p.setAttributes(sectionStyle);
      body.appendParagraph("");

      var questions = section.questions || [];
      for (var q = 0; q < questions.length; q++) {
        var question = questions[q];

        p = body.appendParagraph(question.label);
        p.setAttributes(questionStyle);

        var answer = question.answer || "";
        if (answer && answer !== "—") {
          p = body.appendParagraph(answer);
          p.setAttributes(answerStyle);
        } else {
          p = body.appendParagraph("Not answered");
          p.setAttributes(emptyStyle);
        }

        body.appendParagraph("");
      }

      if (s < sections.length - 1) {
        body.appendHorizontalRule();
        body.appendParagraph("");
      }
    }

    doc.saveAndClose();

    // ---- Email the doc link ----
    var docUrl = doc.getUrl();
    var subject = "📋 " + formName + " Onboarding: " + businessName;
    var htmlBody =
      '<div style="font-family: Arial, sans-serif; max-width: 520px;">' +
        '<h2 style="color: #ff5a1f; font-weight: normal;">New onboarding received</h2>' +
        '<p><strong>Business:</strong> ' + businessName + '</p>' +
        '<p><strong>Form:</strong> ' + formName + '</p>' +
        '<p><strong>Submitted:</strong> ' + dateStr + '</p>' +
        '<br>' +
        '<a href="' + docUrl + '" style="display: inline-block; padding: 12px 24px; background: #ff5a1f; color: #fff; text-decoration: none; border-radius: 6px; font-weight: bold;">Open Google Doc</a>' +
        '<br><br>' +
        '<p style="color: #888; font-size: 12px;">This doc is private in your Google Drive.</p>' +
      '</div>';

    MailApp.sendEmail(YOUR_EMAIL, subject, "New " + formName + " onboarding from " + businessName + ". View: " + docUrl, {
      htmlBody: htmlBody
    });

    // ---- Return success ----
    return ContentService.createTextOutput(JSON.stringify({
      success: true,
      message: "Onboarding saved and emailed"
    })).setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      success: false,
      error: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}
