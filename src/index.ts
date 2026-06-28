const MY_ADDRESS = process.env.MY_ADDRESS!;

const sendTestMail = () => {
  // GmailApp.sendEmail(
  //   MY_ADDRESS,
  //   "GASテスト",
  //   "こんにちは！GASから送信しました。",
  // );

  GmailApp.sendEmail(MY_ADDRESS, "GAS Step2", "これはStep2の練習メールです。", {
    name: "GAS学習",
    cc: MY_ADDRESS,
  });
};

const practiceHtmlMail = () => {
  GmailApp.sendEmail(MY_ADDRESS, "HTMLメール練習", "HTMLメールです。", {
    htmlBody: `
        <h1>HTMLメール</h1>
        <p>こんにちは！</p>
        <b>太字です！</b>
        <hr>
        <p style="color:blue;">
          青文字です！
        </p>
      `,
  });
};

/**
 * HTMLテンプレートから別HTMLファイルの中身を取り込む（styles/app 用）。
 * @param filename HTMLファイル名
 * @returns ファイルの中身
 */
// const include = (filename: string): string => {
//   return HtmlService.createHtmlOutputFromFile(filename).getContent();
// };
