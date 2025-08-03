import { Twilio } from "twilio";
import { twilioConfig } from "./config";

const twilio = new Twilio(twilioConfig.accountSid, twilioConfig.authToken);

async function main() {
  const message = await twilio.messages.create({
    from: "whatsapp:+14155238886",
    contentSid: "HX229f5a04fd0510ce1b071852155d3e75",
    contentVariables: '{"1":"409173"}',
    to: "whatsapp:+60183804497",
  });

  console.log(message);
}

main();
