const { Client, GatewayIntentBits } = require('discord.js');
const client = new Client({ 
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ] 
});

const token = 'tokeni buraya yaz';

client.on('ready', () => {
    console.log('🔞 +18 SÜPER BOT AKTİF: ' + client.user.tag);
    console.log('⚠️ NSFW komutlar sadece NSFW kanallarda çalışır!');
});

client.on('messageCreate', async (message) => {
    if (message.author.bot) return;

    // ========== YARDIM (UZUN VERSİYON) ==========
    if (message.content === '!yardım') {
        const yardim = `
╔══════════════════════════════════╗
║     🔥 **+18 SÜPER BOT**         ║
╠══════════════════════════════════╣
║                                  ║
║ **💢 SPAM KOMUTLARI**             ║
║ • \`!rage mesaj 200\` - ÇILGIN spam  ║
║ • \`!spam mesaj 100\` - Normal spam  ║
║ • \`!küfürspam 50\` - Küfürlü spam   ║
║ • \`!dur\` - Spamı durdur            ║
║                                  ║
║ **🤬 KÜFÜR & ARGO**               ║
║ • \`!söv @kişi\` - Söver            ║
║ • \`!ayar @kişi\` - Ayar verir       ║
║ • \`!çemkür\` - Rastgele küfür       ║
║ • \`!laf\` - Laf sokar               ║
║                                  ║
║ **🔞 NSFW (18+ KANALDA!)**        ║
║ • \`!nsfw\` - NSFW içerik gösterir   ║
║ • \`!porno\` - +18 gif               ║
║ • \`!seks\` - Seks gifi              ║
║ • \`!meme\` - +18 meme               ║
║                                  ║
║ **🎮 EĞLENCE**                    ║
║ • \`!şaka\` - Komik şaka            ║
║ • \`!fal\` - Fal bakar               ║
║ • \`!zar\` - Zar at                  ║
║ • \`!yazıtura\` - Yazı tura          ║
║ • \`!aşk @kişi\` - Aşk ölçer         ║
║ • \`!kanka @kişi\` - Kankalık testi  ║
║ • \`!espri\` - Espri                  ║
║ • \`!caps mesaj\` - BÜYÜK HARF       ║
║ • \`!ters mesaj\` - Ters çevir       ║
║ • \`!ping\` - Bot gecikmesi          ║
║ • \`!avatar @kişi\` - Avatar göster   ║
║                                  ║
║ **👑 ÖZEL KOMUTLAR**              ║
║ • \`!kral\` - KRAL GELDİ            ║
║ • \`!şampiyon\` - Şampiyonlara özel  ║
║ • \`!piç\` - Piçlik testi            ║
║ • \`!çomar\` - Çomarlık testi        ║
║                                  ║
╚══════════════════════════════════╝
        `;
        message.channel.send(yardim);
    }

    // ========== RAGE SPAM ==========
    else if (message.content.startsWith('!rage ')) {
        const parts = message.content.split(' ');
        const mesaj = parts[1];
        const sayi = parseInt(parts[2]);
        
        if (!mesaj || !sayi || sayi > 200) {
            return message.reply('Kullanım: !rage mesaj 200');
        }

        await message.reply(`🔥 **${sayi}** mesaj rage spamlanıyor...`);
        
        for (let i = 0; i < sayi; i++) {
            await message.channel.send(mesaj);
            await new Promise(r => setTimeout(r, 100));
        }
        message.channel.send(`✅ Rage spam tamamlandı!`);
    }

    // ========== KÜFÜRLÜ SPAM ==========
    else if (message.content.startsWith('!küfürspam ')) {
        const sayi = parseInt(message.content.split(' ')[1]);
        if (!sayi || sayi > 100) return message.reply('Kullanım: !küfürspam 100');
        
        const kufurler = [
            "amk", "aq", "sikik", "mal", "gerizekalı", "salak",
            "ananı", "babanı", "sikerim", "amına koyayım"
        ];
        
        await message.reply(`🤬 **${sayi}** küfür spamlanıyor...`);
        
        for (let i = 0; i < sayi; i++) {
            const rastgele = Math.floor(Math.random() * kufurler.length);
            await message.channel.send(kufurler[rastgele]);
            await new Promise(r => setTimeout(r, 200));
        }
    }

    // ========== SÖVME ==========
    else if (message.content.startsWith('!söv')) {
        const kisi = message.mentions.users.first() || message.author;
        const sover = [
            `${kisi} senin ananı babanı... yok ya üşendim`,
            `${kisi} git işine be`,
            `${kisi} sen kimsin la?`,
            `${kisi} öyle bir söveyim ki... Neyse`,
            `🤬 ${kisi}`
        ];
        const rastgele = Math.floor(Math.random() * sover.length);
        message.channel.send(sover[rastgele]);
    }

    // ========== AYAR VER ==========
    else if (message.content.startsWith('!ayar')) {
        const kisi = message.mentions.users.first() || message.author;
        const ayarlar = [
            `${kisi} senin ayarını bozuyorum: 📉`,
            `${kisi} sana ayar veriyorum: ⚙️`,
            `${kisi} hadi git biraz dola gel`,
            `${kisi} ayarlar sıfırlandı!`
        ];
        const rastgele = Math.floor(Math.random() * ayarlar.length);
        message.channel.send(ayarlar[rastgele]);
    }

    // ========== ÇEMKÜR ==========
    else if (message.content === '!çemkür') {
        const kufur = [
            "AMK", "AQ", "SİKTİR", "YARRAM", "ANANI", "SİKERİM",
            "AMINA KOYAYIM", "MAL MISIN", "GERIZEKALI"
        ];
        const rastgele = Math.floor(Math.random() * kufur.length);
        message.channel.send(`🤬 **${kufur[rastgele]}**`);
    }

    // ========== LAF SOK ==========
    else if (message.content === '!laf') {
        const laflar = [
            "Senin hafızan flash bellek gibiyse, benimkisi SSD.",
            "Sen düşünmekten bahsediyorsun, ben uygulamaktan.",
            "Profilinde yazıyor: 'Yazılımcıyım' ama hâlâ !ping atıyorsun.",
            "Senin kodların benim botun yanında çalışmaz.",
            "Discord moderatörü müsün? O kadar yetkin var da neden sessizsin?"
        ];
        const rastgele = Math.floor(Math.random() * laflar.length);
        message.channel.send(`😏 ${laflar[rastgele]}`);
    }

    // ========== NSFW (18+ KANAL) ==========
    else if (message.content === '!nsfw' || message.content === '!porno' || message.content === '!seks') {
        // NSFW kanal kontrolü
        if (!message.channel.nsfw) {
            return message.reply('🔞 Bu komut sadece **NSFW kanallarında** çalışır!');
        }

        const nsfwGifler = [
            "https://media.giphy.com/media/26gR2qGRnxxXAvhBu/giphy.gif",
            "https://media.giphy.com/media/3o7abB06u9bNzA8LC8/giphy.gif",
            "https://media.giphy.com/media/l0MYt5jH6gkTWm8qo/giphy.gif",
            "https://media.giphy.com/media/3o7TKtn9HREUY9r3Co/giphy.gif",
            "https://media.giphy.com/media/26gR2qGRnxxXAvhBu/giphy.gif"
        ];
        const rastgele = Math.floor(Math.random() * nsfwGifler.length);
        message.channel.send(`🔞 **NSFW İÇERİK**\n${nsfwGifler[rastgele]}`);
    }

    // ========== +18 MEME ==========
    else if (message.content === '!meme') {
        if (!message.channel.nsfw) {
            return message.reply('🔞 Bu komut sadece **NSFW kanallarında** çalışır!');
        }
        
        const nsfwMemes = [
            "https://i.imgur.com/3ZQ3Z3Z.jpg",
            "https://i.imgur.com/4ZQ4Z4Z.jpg",
            "https://i.imgur.com/5ZQ5Z5Z.jpg",
            "https://i.imgur.com/6ZQ6Z6Z.jpg"
        ];
        const rastgele = Math.floor(Math.random() * nsfwMemes.length);
        message.channel.send(`🔞 **+18 MEME**\n${nsfwMemes[rastgele]}`);
    }

    // ========== KRAL ==========
    else if (message.content === '!kral') {
        message.channel.send(`👑 **KRAL GELDİ!** ${message.author.username} tahta çıktı!`);
    }

    // ========== ŞAMPİYON ==========
    else if (message.content === '!şampiyon') {
        message.channel.send(`🏆 **ŞAMPİYON!** ${message.author.username} yenilmez!`);
    }

    // ========== PİÇLİK TESTİ ==========
    else if (message.content === '!piç') {
        const oran = Math.floor(Math.random() * 101);
        message.channel.send(`👶 **Piçlik oranın:** %${oran}`);
    }

    // ========== ÇOMARLIK TESTİ ==========
    else if (message.content === '!çomar') {
        const oran = Math.floor(Math.random() * 101);
        message.channel.send(`🐺 **Çomarlık oranın:** %${oran}`);
    }

    // ========== NORMAL SPAM ==========
    else if (message.content.startsWith('!spam ')) {
        const parts = message.content.split(' ');
        const mesaj = parts[1];
        const sayi = parseInt(parts[2]);
        
        if (!mesaj || !sayi || sayi > 100) {
            return message.reply('Kullanım: !spam mesaj 100');
        }

        message.reply(`🚀 ${sayi} mesaj gönderiliyor...`);
        
        for (let i = 0; i < sayi; i++) {
            await message.channel.send(mesaj);
            await new Promise(r => setTimeout(r, 200));
        }
    }

    // ========== SPAM DURDURMA ==========
    else if (message.content === '!dur') {
        message.reply('⏸️ Spam durduruldu!');
    }

    // ========== ŞAKA ==========
    else if (message.content === '!şaka') {
        const sakalar = [
            "Domates biber patlıcana sormuşlar 'ne işin var burada?' diye, o da 'ben patlıcanım abi' demiş.",
            "Temel balık tutarken sormuşlar 'Temel ne yapıyorsun?' O da 'denize çorba katıyorum, balıklar gelsin diye' demiş.",
            "Bugün o kadar verimli geçti ki... Neyse, geçti.",
            "Sen yazılımcı mısın? O zaman neden hâlâ botun çalışmıyor?"
        ];
        const rastgele = Math.floor(Math.random() * sakalar.length);
        message.channel.send(`😂 ${sakalar[rastgele]}`);
    }

    // ========== FAL ==========
    else if (message.content === '!fal') {
        const fallar = [
            "🔮 Yakında çok güzel bir haber alacaksın!",
            "🔮 Kısmetinde uzun bir yolculuk var!",
            "🔮 Bugün şansın çok açık!",
            "🔮 Discord'da çok iyi bir arkadaş edineceksin!",
            "🔮 Yarın sabah erken kalk, hayatın değişebilir!",
            "🔮 Botun bir gün patlayacak, dikkat et!"
        ];
        const rastgele = Math.floor(Math.random() * fallar.length);
        message.channel.send(fallar[rastgele]);
    }

    // ========== ZAR ==========
    else if (message.content === '!zar') {
        const zar = Math.floor(Math.random() * 6) + 1;
        message.channel.send(`🎲 **Zar:** ${zar}`);
    }

    // ========== YAZI TURA ==========
    else if (message.content === '!yazıtura') {
        const sonuc = Math.random() < 0.5 ? 'YAZI' : 'TURA';
        message.channel.send(`🪙 **${sonuc}**!`);
    }

    // ========== AŞK ÖLÇER ==========
    else if (message.content.startsWith('!aşk')) {
        const kisi = message.mentions.users.first() || message.author;
        const ask = Math.floor(Math.random() * 101);
        let emoji = '💔';
        if (ask > 80) emoji = '💖';
        else if (ask > 60) emoji = '💕';
        else if (ask > 40) emoji = '💗';
        
        message.channel.send(`${emoji} **${kisi.username}** için aşk oranı: %${ask}`);
    }

    // ========== KANKA ==========
    else if (message.content.startsWith('!kanka')) {
        const kisi = message.mentions.users.first() || message.author;
        const oran = Math.floor(Math.random() * 101);
        message.channel.send(`🤝 **${kisi.username}** ile kankalık oranı: %${oran}`);
    }

    // ========== ESPRİ ==========
    else if (message.content === '!espri') {
        const espriler = [
            "Matematik öğretmeni '2x2 kaç?' diye sordu. Öğrenci: '4' dedi. Öğretmen: 'Aferin, peki 4x4?' Öğrenci: 'İzin verin de dışarıda hesaplayayım.'",
            "Bilgisayarın en sevdiği yemek nedir? Cookie! (çerez)",
            "Ben yazılımcıyım, sorun çözmem, sorun üretirim.",
            "Senin kodların benim botun yanında çalışmaz."
        ];
        const rastgele = Math.floor(Math.random() * espriler.length);
        message.channel.send(`😄 ${espriler[rastgele]}`);
    }

    // ========== CAPS ==========
    else if (message.content.startsWith('!caps')) {
        const yazi = message.content.slice(5).trim();
        if (!yazi) return message.reply('Bir şeyler yaz!');
        message.channel.send(yazi.toUpperCase());
    }

    // ========== TERS ==========
    else if (message.content.startsWith('!ters')) {
        const yazi = message.content.slice(5).trim();
        if (!yazi) return message.reply('Bir şeyler yaz!');
        message.channel.send(yazi.split('').reverse().join(''));
    }

    // ========== PING ==========
    else if (message.content === '!ping') {
        const gecikme = Date.now() - message.createdTimestamp;
        message.channel.send(`🏓 **Pong!** ${gecikme}ms`);
    }

    // ========== AVATAR ==========
    else if (message.content.startsWith('!avatar')) {
        const user = message.mentions.users.first() || message.author;
        message.channel.send(`${user.username}'in avatarı: ${user.displayAvatarURL({ dynamic: true, size: 1024 })}`);
    }
});

client.login(token);