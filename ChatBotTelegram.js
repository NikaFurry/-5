const { Telegraf, Markup } = require('telegraf');
require('dotenv').config();

const bot = new Telegraf(process.env.BOT_TOKEN);

bot.start((ctx) => {
    const firstName = ctx.from.first_name;

    ctx.replyWithHTML(`<b>Привет, октагон!</b>\n\nИ я приветствую тебя, ${firstName}!` +
        `<i>Это тестовый бот с полным функционалом для задания.</i>\n\n` +
        `📋 <b>Основные команды:</b>\n` +
        `/help - Список всех команд\n` +
        `/site - Ссылка на сайт Октагона\n` +
        `/creator - Информация о создателе\n\n`,
        Markup.keyboard([
            ['/help', '/site'],
            ['/creator'],
            ['📋 Меню команд']
        ]).resize()
    );

});

bot.help((ctx) => {
    ctx.replyWithHTML(
        `<b>📚 СПИСОК КОМАНД</b>\n\n` +
        `<b>Основные команды:</b>\n` +
        `<code>/start</code> - Начать работу с ботом\n` +
        `<code>/help</code> - Этот список команд (2 команды с описанием)\n` +
        `<code>/site</code> - Ссылка на сайт Октагона\n` +
        `<code>/creator</code> - ФИО создателя бота\n\n` +
        `<i>Используйте кнопки ниже для быстрого доступа:</i>`,
        Markup.inlineKeyboard([
            [
                Markup.button.url('🌐 Сайт Октагона', 'https://octagonsoft.ru/'),
                Markup.button.callback('👨‍💻 Создатель', 'show_creator')
            ]
            ])
    );
});
bot.command('Информация', (ctx) => {
    ctx.replyWithPhoto('https://via.placeholder.com/400x200/0088cc/ffffff?text=Octagon+Bot', {
        caption: '<b>Octagon Test Bot</b>\n\n' +
                'Это тестовый бот созданный для выполнения задания.\n' +
                'Он умеет:\n' +
                '• Приветствовать пользователя\n' +
                '• Отвечать на команды\n' +
                '• Показывать кнопки\n\n' +
                'Версия: 1.0.0',
        parse_mode: 'HTML'
    });
});
bot.command('creator', (ctx) => {
    ctx.replyWithHTML(
        `<b>👨‍💻 СОЗДАТЕЛЬ БОТА</b>\n\n` +
        `<b>ФИО:</b> Малюжанцева В. В.\n`+
        `<b>Проект:</b> Тестовый бот для Octagon`
         );
});
bot.command('site', (ctx) => {
    ctx.replyWithHTML(
        `<b>🌐 Сайт компании "Октагон"</b>\n\n` +
        `Официальный сайт: <a href="https://octagon-students.ru/">octagonsoft.ru</a>\n\n` 
    );
});

bot.action('show_creator', (ctx) => {
    ctx.answerCbQuery();
    ctx.replyWithHTML(
        `<b>👨‍💻 СОЗДАТЕЛЬ</b>\n\n` +
        `<b>ФИО:</b> Малюжанцева В. В.\n` +
        `<b>Проект:</b> Тестовый бот для Octagon`
    );
});

bot.launch()
    .then(() => {
        console.log('=== OCTAGON BOT ЗАПУЩЕН ===');
        console.log('1. Найдите бота в Telegram');
        console.log('2. Напишите /start');
        console.log('3. Получите приветствие "Привет, октагон!"');
    })
    .catch(console.error);

process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));