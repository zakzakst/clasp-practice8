const sendTestMail = () => {
  // GmailApp.sendEmail(
  //   "e1433104@gmail.com",
  //   "GASテスト",
  //   "こんにちは！GASから送信しました。",
  // );

  GmailApp.sendEmail(
    "e1433104@gmail.com",
    "GAS Step2",
    "これはStep2の練習メールです。",
    {
      name: "GAS学習",
      cc: "e1433104@gmail.com",
    },
  );
};

/**
 * HTMLテンプレートから別HTMLファイルの中身を取り込む（styles/app 用）。
 * @param filename HTMLファイル名
 * @returns ファイルの中身
 */
// const include = (filename: string): string => {
//   return HtmlService.createHtmlOutputFromFile(filename).getContent();
// };
