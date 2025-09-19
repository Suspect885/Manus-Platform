import logging
import random

from telegram import ForceReply, Update
from telegram.ext import Application, CommandHandler, ContextTypes, MessageHandler, filters

logging.basicConfig(
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s", level=logging.INFO
)
logging.getLogger("httpx").setLevel(logging.WARNING)

logger = logging.getLogger(__name__)

# Game state for each user
user_games = {}

async def start_command(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    user = update.effective_user
    await update.message.reply_html(
        f"مرحباً {user.mention_html()}! أنا بوت تيليجرام بسيط. يمكنك استخدام الأوامر التالية:\n"\
        "/start - لبدء اللعبة أو رؤية هذه الرسالة\n"\
        "/help - للحصول على المساعدة\n"\
        "/guess - لبدء لعبة تخمين الأرقام",
        reply_markup=ForceReply(selective=True),
    )

async def help_command(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    await update.message.reply_text(
        "أنا بوت بسيط. يمكنك استخدام الأوامر التالية:\n"\
        "/start - لبدء اللعبة أو رؤية هذه الرسالة\n"\
        "/help - للحصول على المساعدة\n"\
        "/guess - لبدء لعبة تخمين الأرقام"
    )

async def guess_start_command(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    user_id = update.effective_user.id
    secret_number = random.randint(1, 100)
    user_games[user_id] = {
        "secret_number": secret_number,
        "attempts": 0
    }
    await update.message.reply_text(
        "لقد بدأت لعبة تخمين الأرقام! لقد اخترت رقمًا بين 1 و 100. حاول تخمينه!"
    )

async def guess_number(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    user_id = update.effective_user.id
    if user_id not in user_games:
        await update.message.reply_text("الرجاء بدء لعبة جديدة باستخدام الأمر /guess أولاً.")
        return

    try:
        guess = int(update.message.text)
        user_games[user_id]["attempts"] += 1
        attempts = user_games[user_id]["attempts"]
        secret_number = user_games[user_id]["secret_number"]

        if guess < secret_number:
            await update.message.reply_text(f"الرقم الذي خمنته ({guess}) صغير جداً! حاول مرة أخرى. (المحاولات: {attempts})")
        elif guess > secret_number:
            await update.message.reply_text(f"الرقم الذي خمنته ({guess}) كبير جداً! حاول مرة أخرى. (المحاولات: {attempts})")
        else:
            await update.message.reply_text(
                f"تهانينا! لقد خمنت الرقم الصحيح ({secret_number}) في {attempts} محاولات!\n"\
                "لبدء لعبة جديدة، استخدم الأمر /guess."
            )
            del user_games[user_id] # End the game for this user
    except ValueError:
        await update.message.reply_text("الرجاء إدخال رقم صحيح.")

def main() -> None:
    application = Application.builder().token("YOUR_BOT_TOKEN").build()

    application.add_handler(CommandHandler("start", start_command))
    application.add_handler(CommandHandler("help", help_command))
    application.add_handler(CommandHandler("guess", guess_start_command))

    application.add_handler(MessageHandler(filters.TEXT & ~filters.COMMAND, guess_number))

    application.run_polling(allowed_updates=Update.ALL_TYPES)

if __name__ == "__main__":
    main()

