import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {

    app.event('member_joined_channel', async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`Heyyy <@${event.user}>!!! welcome to the place wherin I occasionally speak`)
        }
    });

    app.event('member_left_channel', async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`bye <@${event.user}> :byee:`)
        }
    });

    app.message('normie is a catboy', async ({ message, say }) => {
        await say(`:true_compressed:`)
    });

    app.command('/anon-annoy-drew', async ({ command, ack, respond }) => {
      await ack();

      await respond(`<@U096NV7RV1R>`);
    });

    await app.start(process.env.PORT || 3000);

    app.logger.info('Your Slack bot is running!');
})();
