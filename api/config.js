// Devolve as configurações guardadas nas variáveis de ambiente da Vercel.
// Nada aqui é segredo: o Client ID da Twitch e o nome do canal são públicos.
module.exports = (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json({
    twitchClientId: process.env.TWITCH_CLIENT_ID || '',
    twitchChannel: process.env.TWITCH_CHANNEL || ''
  });
};
