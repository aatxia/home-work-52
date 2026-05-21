export const authApi = {
  async login(credentials) {
    await new Promise((resolve) => setTimeout(resolve, 600));
    if (!credentials.email || !credentials.password) {
      throw new Error('Заповніть email та пароль');
    }
    return {
      token: 'mock-jwt-token',
      user: {
        name: credentials.email.split('@')[0],
        email: credentials.email,
        role: 'Manga Enthusiast',
        avatar: 'https://placehold.co/150x150/000/FFF?text=IR',
        stats: { chaptersRead: 142, reviews: 12 },
        recentActivity: [
          'Додано до улюблених "InkRealm of Shadows"',
          'Оновлено статус: "Розробляю Redux Toolkit додаток"',
          'Залишено відгук на "Cyberpunk: Neon Tears"',
        ],
      },
    };
  },
};
