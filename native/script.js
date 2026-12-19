document.addEventListener("DOMContentLoaded", () => {

    const root = document.documentElement;

    const loginForm = document.getElementById("login-form");
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");
    const rememberSession = document.getElementById("remember-session");

    const emailError = document.getElementById("email-error");
    const passwordError = document.getElementById("password-error");
    const formMessage = document.getElementById("form-message");

    const passwordToggle = document.getElementById("password-toggle");

    const languageToggle = document.getElementById("language-toggle");
    const fontSizeToggle = document.getElementById("font-size-toggle");
    const contrastToggle = document.getElementById("contrast-toggle");

    const musicPlayer = document.getElementById("music-player");
    const musicToggle = document.getElementById("music-toggle");
    const backgroundMusic = document.getElementById("background-music");
    const celebrationMusic = document.getElementById("celebration-music");
    const trackTitle = document.getElementById("track-title");

    const tvScreen = document.getElementById("easter-egg-screen");
    const tvVideo = document.getElementById("tv-video");
    const tvImage = document.getElementById("tv-image");

    const adviceButton = document.getElementById("advice-button");
    const buttonA = document.getElementById("button-a");
    const buttonB = document.getElementById("button-b");

    const socialButtons = document.querySelectorAll("[data-provider]");

    let buttonAudioContext = null;

   const buttonSounds = {
    A: new Audio("sounds/button-a.mp3"),
    B: new Audio("sounds/button-b.mp3"),
    error: new Audio("sounds/combination-error.mp3")
};

function playButtonSound(type) {
    const sound = buttonSounds[type];

    if (!sound) {
        return;
    }

    sound.currentTime = 0;

    sound.play().catch(error => {
        console.warn("Не удалось воспроизвести звук:", error);
    });
}

    const translations = {
        ru: {
            authentication: "АУТЕНТИФИКАЦИЯ",
            select: "ВЫБРАТЬ",
            back: "НАЗАД",

            loginTitle: "АВТОРИЗАЦИЯ",
            loginDescription: "Почта: oiiai@oiiai.com; Пароль: pupupuIbebebe",

            emailLabel: "ЭЛЕКТРОННАЯ ПОЧТА",
            passwordLabel: "ПАРОЛЬ",
            passwordHint: "Не менее 8 символов",

            show: "ПОКАЗАТЬ",
            hide: "СКРЫТЬ",
            loginButton: "ВОЙТИ",
            rememberSession: "СОХРАНЯТЬ СЕССИЮ",

            orConnect: "ИЛИ ВОЙТИ ЧЕРЕЗ",

            nowPlaying: "СЕЙЧАС ИГРАЕТ",
            contrast: "КОНТРАСТ",
            advice: "СОВЕТЫ",

            emailRequired: "Введите электронную почту",
            emailInvalid: "Ошибка! Введите корректный адрес почты",

            passwordRequired: "Введите пароль",
            passwordShort: "Ошибка! Пароль должен содержать минимум 8 символов",

            loginSuccess: "Авторизация успешно пройдена!",
            invalidCredentials: "Ошибка! Неверная электронная почта или пароль",
            savedLogin: "Сохранённый логин загружен",

            socialUnavailable: "Авторизация через этот сервис пока недоступна",

            radioWaiting: "РАДИО ОЖИДАЕТ ТРЕК",
            radioError: "НЕ УДАЛОСЬ ЗАГРУЗИТЬ ТРЕК"
        },

        en: {
            authentication: "USER AUTHENTICATION",
            select: "SELECT",
            back: "BACK",

            loginTitle: "LOGIN",
            loginDescription: "E-mail: oiiai@oiiai.com; Password: pupupuIbebebe",

            emailLabel: "E-MAIL",
            passwordLabel: "PASSWORD",
            passwordHint: "At least 8 characters",

            show: "SHOW",
            hide: "HIDE",
            loginButton: "LOG IN",
            rememberSession: "REMEMBER THIS SESSION",

            orConnect: "OR CONNECT",

            nowPlaying: "NOW PLAYING",
            contrast: "CONTRAST",
            advice: "ADVICES",

            emailRequired: "Enter your e-mail address.",
            emailInvalid: "Error! Enter a valid e-mail address.",

            passwordRequired: "Enter your password.",
            passwordShort: "Error! Password must contain at least 8 characters.",

            loginSuccess: "Authorization successful!",
            invalidCredentials: "Error! Incorrect e-mail or password.",
            savedLogin: "Saved login has been restored.",

            socialUnavailable: "Social login is currently unavailable.",

            radioWaiting: "RADIO IS WAITING FOR A TRACK",
            radioError: "COULD NOT LOAD THE TRACK"
        }
    };

    let currentLanguage = localStorage.getItem("auth-language");

    if (currentLanguage !== "ru" && currentLanguage !== "en") {
        currentLanguage = navigator.language.toLowerCase().startsWith("ru")
                ? "ru"
                : "en";
    }

    function translatePage() {
        document.documentElement.lang = currentLanguage;

        document.querySelectorAll("[data-i18n]").forEach(element => {
            const key = element.dataset.i18n;

            const translation = translations[currentLanguage][key];

            if (translation) {
                element.textContent = translation;
            }
        });

        languageToggle.textContent =
            currentLanguage === "ru" ? "RU / EN" : "EN / RU";

        passwordToggle.textContent =
            passwordInput.type === "password"
                ? translations[currentLanguage].show
                : translations[currentLanguage].hide;
    }

    languageToggle.addEventListener("click", () => {
        currentLanguage = currentLanguage === "ru" ? "en" : "ru";

        localStorage.setItem("auth-language", currentLanguage);

        translatePage();
    });

    const tracks = [
        {
            src: "music/High Flying Groove - Sonic Riders [OST].mp3",
            title: "High Flying Groove - Sonic Riders"
        },
        {
            src: "music/Theme of Metal City - Sonic Riders [OST].mp3",
            title: "Theme of Metal City - Sonic Riders"
        },
        {
            src: "music/Will You Continue - Sonic Adventure [OST].mp3",
            title: "Will You Continue - Sonic Adventure"
        },
        {
            src: "music/Start Up Your EX Gear! - Sonic Riders [OST].mp3",
            title: "Start Up Your EX Gear! - Sonic Riders"
        }
    ];

    const abbaTrack = {
        src: "music/ABBA - Money, Money, Money.mp3",
        title: "ABBA - Money, Money, Money"
    };

    let currentTrackIndex = -1;
    let currentTrack = null;

    let musicIsPlaying = false;

    function updateTrackDisplay(title) {
        trackTitle.textContent = title;
    }

    function updateMusicPlayer() {
        musicPlayer.classList.toggle("is-playing", musicIsPlaying);
        musicPlayer.classList.toggle("is-paused", !musicIsPlaying);
        musicToggle.setAttribute("aria-pressed", String(musicIsPlaying));
    }

    function getRandomTrackIndex() {
        if (tracks.length === 0) {
            return -1;
        }

        if (tracks.length === 1) {
            return 0;
        }

        let nextIndex;

        do {
            nextIndex = Math.floor(Math.random() * tracks.length);
        } while (nextIndex === currentTrackIndex);

        return nextIndex;
    }

    async function playTrack(track) {
        currentTrack = track;

        backgroundMusic.src = track.src;
        backgroundMusic.load();

        updateTrackDisplay(track.title);

        try {
            await backgroundMusic.play();

            musicIsPlaying = true;

        } catch (error) {
            musicIsPlaying = false;

            console.warn("Не удалось запустить музыку:", error);
        }

        if (currentTrack === abbaTrack) {
            setTvVideo("media/abba-video.mp4", musicIsPlaying);

        } else if (currentTvMode === "abba") {
            setTvVideo("media/tv-noise.mp4", true);
        }

        updateMusicPlayer();
    }

    async function playRandomTrack() {
        currentTrackIndex = getRandomTrackIndex();

        if (currentTrackIndex === -1) {
            updateTrackDisplay(
                translations[currentLanguage].radioError
            );

            return;
        }

        await playTrack(tracks[currentTrackIndex]);
    }

    async function toggleMusic() {

        if (rewardIsPlaying) {
            return;
        }

        if (musicIsPlaying) {

            backgroundMusic.pause();

            if (currentTrack === abbaTrack) {
                tvVideo.pause();
            }

            musicIsPlaying = false;

        } else if (backgroundMusic.src && !backgroundMusic.ended) {

            try {
                await backgroundMusic.play();

                musicIsPlaying = true;

                if (currentTrack === abbaTrack) {
                    setTvVideo("media/abba-video.mp4", true);
                }

            } catch (error) {
                musicIsPlaying = false;

                console.warn("Не удалось продолжить музыку:", error);
            }

        } else {

            await playRandomTrack();

            return;
        }

        updateMusicPlayer();
    }

    musicToggle.addEventListener("click", toggleMusic);

    backgroundMusic.addEventListener("ended", () => {
        musicIsPlaying = false;

        updateMusicPlayer();

        if (currentTrack === abbaTrack) {
            setTvVideo("media/tv-noise.mp4", true);
        }

        playRandomTrack();
    });

    backgroundMusic.addEventListener("error", () => {
        musicIsPlaying = false;

        if (currentTrack === abbaTrack) {
            setTvVideo("media/tv-noise.mp4", true);
        }

        updateMusicPlayer();

        updateTrackDisplay(
            translations[currentLanguage].radioError
        );

        console.warn(
            "Не удалось загрузить аудиофайл:",
            backgroundMusic.currentSrc
        );
    });

    let currentTvMode = "noise";

    let adviceTimer = null;

    function setTvVideo(src, shouldPlay = true) {
        clearTimeout(adviceTimer);

        tvImage.hidden = true;
        tvImage.classList.remove("is-visible");

        tvVideo.hidden = false;

        const source = tvVideo.querySelector("source");

        if (source.getAttribute("src") !== src) {
            source.setAttribute("src", src);

            tvVideo.load();
        }

        currentTvMode = src === "media/abba-video.mp4"
            ? "abba"
            : "noise";

        if (shouldPlay) {

            tvVideo.play().catch(() => {
            });

        } else {

            tvVideo.pause();
        }
    }

    function showTvImage(src) {
        tvVideo.pause();

        tvVideo.hidden = true;

        tvImage.src = src;

        tvImage.hidden = false;

        tvImage.classList.remove("is-visible");

        void tvImage.offsetWidth;

        tvImage.classList.add("is-visible");
    }

    function restoreTv() {

        if (currentTrack === abbaTrack) {
            setTvVideo(
                "media/abba-video.mp4",
                musicIsPlaying
            );

        } else {

            setTvVideo("media/tv-noise.mp4", true);
        }
    }

    const adviceImages = [
        "media/advices/sonic-advice-1.png",
        "media/advices/sonic-advice-2.png",
        "media/advices/sonic-advice-3.png",
        "media/advices/not-sonic-but-advise-from-the-first-lecture.png"
    ];

    let shuffledAdvices = [];
    let lastAdvice = null;

    function shuffleArray(array) {
        const shuffled = [...array];

        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));

            [shuffled[i], shuffled[j]] =
                [shuffled[j], shuffled[i]];
        }

        return shuffled;
    }

    function getNextAdvice() {
        if (adviceImages.length === 0) {
            return null;
        }

        if (shuffledAdvices.length === 0) {
            shuffledAdvices = shuffleArray(adviceImages);

            if (
                shuffledAdvices.length > 1 &&
                shuffledAdvices[0] === lastAdvice
            ) {
                [shuffledAdvices[0], shuffledAdvices[1]] =
                    [shuffledAdvices[1], shuffledAdvices[0]];
            }
        }

        const nextAdvice = shuffledAdvices.shift();

        lastAdvice = nextAdvice;

        return nextAdvice;
    }

    adviceButton.addEventListener("click", () => {
        if (rewardIsPlaying) {
            return;
        }

        clearTimeout(adviceTimer);

        const image = getNextAdvice();

        if (!image) {
            return;
        }

        showTvImage(image);

        adviceTimer = setTimeout(() => {
            restoreTv();
        }, 5000);
    });

    const rewardImages = [
        "media/rewards/sillik.png",
        "media/rewards/tatarin.png",
        "media/rewards/tipa-jaba-script.png"
    ];

    function getRandomImage(images) {
    if (images.length === 0) {
        return null;
    }

    const randomIndex = Math.floor(
        Math.random() * images.length
    );

    return images[randomIndex];
}

    let rewardIsPlaying = false;
    let previousMusicTime = 0;
    let musicWasPlaying = false;

    async function showReward() {
        if (rewardIsPlaying) {
            return;
        }

        rewardIsPlaying = true;

        clearTimeout(adviceTimer);

        musicWasPlaying = musicIsPlaying;

        previousMusicTime = backgroundMusic.currentTime;

        backgroundMusic.pause();

        tvVideo.pause();

        musicIsPlaying = false;

        updateMusicPlayer();

        showTvImage(
            getRandomImage(rewardImages)
        );

        celebrationMusic.currentTime = 0;

        try {
            await celebrationMusic.play();

        } catch (error) {
            console.warn(
                "Не удалось запустить праздничную мелодию:",
                error
            );

            finishReward();
        }
    }

    async function finishReward() {
        if (!rewardIsPlaying) {
            return;
        }

        rewardIsPlaying = false;

        celebrationMusic.pause();

        celebrationMusic.currentTime = 0;

        if (musicWasPlaying && backgroundMusic.src) {

            backgroundMusic.currentTime = previousMusicTime;

            try {
                await backgroundMusic.play();

                musicIsPlaying = true;

            } catch (error) {
                musicIsPlaying = false;

                console.warn(
                    "Не удалось продолжить радио:",
                    error
                );
            }

        } else {

            musicIsPlaying = false;
        }

        updateMusicPlayer();

        restoreTv();
    }

    celebrationMusic.addEventListener(
        "ended",
        finishReward
    );

    celebrationMusic.addEventListener("error", () => {
        if (rewardIsPlaying) {
            finishReward();
        }
    });

    tvScreen.addEventListener("click", showReward);

    tvScreen.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            showReward();
        }
    });

    const secretSequence = ["A", "B", "B", "A"];

    let enteredSequence = [];

    async function handleSecretButton(button) {

        if (rewardIsPlaying) {
            return;
        }

        const expectedButton =
            secretSequence[enteredSequence.length];

        if (button !== expectedButton) {

            enteredSequence = [];

            playButtonSound("error");

            return;
        }

        enteredSequence.push(button);

        playButtonSound(button);

        if (enteredSequence.length === secretSequence.length) {

            enteredSequence = [];

            clearTimeout(adviceTimer);

            setTvVideo(
                "media/abba-video.mp4",
                false
            );

            await playTrack(abbaTrack);
        }
    }

    buttonA.addEventListener("click", () => {
        handleSecretButton("A");
    });

    buttonB.addEventListener("click", () => {
        handleSecretButton("B");
    });

    passwordToggle.addEventListener("click", () => {
        const isHidden = passwordInput.type === "password";

        passwordInput.type = isHidden ? "text" : "password";

        passwordToggle.textContent =
            isHidden
                ? translations[currentLanguage].hide
                : translations[currentLanguage].show;
    });

    const demoCredentials = {
        email: "oiiai@oiiai.com",
        password: "pupupuIbebebe"
    };

    const savedCredentialsKey = "auth-saved-credentials";
    const temporaryCredentialsKey = "auth-temporary-credentials";

    function restoreSavedLogin() {
        const savedCredentials =
            localStorage.getItem(savedCredentialsKey) ||
            sessionStorage.getItem(temporaryCredentialsKey);

        if (!savedCredentials) {
            return;
        }

        const credentials = JSON.parse(savedCredentials);
        const [email, password] = Object.entries(credentials)[0];

        emailInput.value = email;
        passwordInput.value = password;

        rememberSession.checked =
            localStorage.getItem(savedCredentialsKey) !== null;

        formMessage.textContent =
            translations[currentLanguage].savedLogin;

        formMessage.className = "form-message";
    }

    function saveLogin(email, password) {
        const credentials = {
            [email]: password
        };

        if (rememberSession.checked) {
            localStorage.setItem(
                savedCredentialsKey,
                JSON.stringify(credentials)
            );

            sessionStorage.removeItem(temporaryCredentialsKey);
        } else {
            sessionStorage.setItem(
                temporaryCredentialsKey,
                JSON.stringify(credentials)
            );

            localStorage.removeItem(savedCredentialsKey);
        }
    }

    function clearErrors() {
        emailError.textContent = "";

        passwordError.textContent = "";

        document.querySelectorAll(".field").forEach(field => {
            field.classList.remove("has-error");
            field.querySelector("input").removeAttribute("aria-invalid");
        });

        formMessage.textContent = "";

        formMessage.className = "form-message";
    }

    function showError(input, errorElement, message) {
        errorElement.textContent = message;
        input.setAttribute("aria-invalid", "true");
        input.closest(".field").classList.add("has-error");
    }

    function validateEmail(email) {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        return emailPattern.test(email);
    }

    function validateForm() {
        clearErrors();

        let isValid = true;

        const email = emailInput.value.trim();

        const password = passwordInput.value;

        const text = translations[currentLanguage];

        if (!email) {

            showError(
                emailInput,
                emailError,
                text.emailRequired
            );

            isValid = false;

        } else if (!validateEmail(email)) {

            showError(
                emailInput,
                emailError,
                text.emailInvalid
            );

            isValid = false;
        }

        if (!password) {

            showError(
                passwordInput,
                passwordError,
                text.passwordRequired
            );

            isValid = false;

        } else if (password.length < 8) {

            showError(
                passwordInput,
                passwordError,
                text.passwordShort
            );

            isValid = false;
        }

        return isValid;
    }

    loginForm.addEventListener("submit", event => {
        event.preventDefault();

        if (!validateForm()) {
            return;
        }

        const enteredEmail = emailInput.value.trim();
        const enteredPassword = passwordInput.value;

        if (
            enteredEmail !== demoCredentials.email ||
            enteredPassword !== demoCredentials.password
        ) {
            formMessage.textContent =
                translations[currentLanguage].invalidCredentials;

            formMessage.className =
                "form-message is-error";

            return;
        }

        saveLogin(enteredEmail, enteredPassword);

        formMessage.textContent =
            translations[currentLanguage].loginSuccess;

        formMessage.className =
            "form-message is-success";
    });

    emailInput.addEventListener("input", () => {
        emailError.textContent = "";
        emailInput.removeAttribute("aria-invalid");

        emailInput
            .closest(".field")
            .classList.remove("has-error");
    });

    passwordInput.addEventListener("input", () => {
        passwordError.textContent = "";
        passwordInput.removeAttribute("aria-invalid");

        passwordInput
            .closest(".field")
            .classList.remove("has-error");
    });

    socialButtons.forEach(button => {
        button.addEventListener("click", () => {

            formMessage.textContent =
                translations[currentLanguage].socialUnavailable;

            formMessage.className =
                "form-message is-error";
        });
    });

    let largeTextEnabled =
        localStorage.getItem("auth-large-text") === "true";

    function updateFontSize() {
        root.classList.toggle(
            "large-text",
            largeTextEnabled
        );

        fontSizeToggle.setAttribute(
            "aria-pressed",
            String(largeTextEnabled)
        );
    }

    fontSizeToggle.addEventListener("click", () => {
        largeTextEnabled = !largeTextEnabled;

        localStorage.setItem(
            "auth-large-text",
            String(largeTextEnabled)
        );

        updateFontSize();
    });

    let highContrastEnabled =
        localStorage.getItem("auth-high-contrast") === "true";

    function updateContrast() {
        root.classList.toggle(
            "high-contrast",
            highContrastEnabled
        );

        contrastToggle.setAttribute(
            "aria-pressed",
            String(highContrastEnabled)
        );
    }

    contrastToggle.addEventListener("click", () => {
        highContrastEnabled = !highContrastEnabled;

        localStorage.setItem(
            "auth-high-contrast",
            String(highContrastEnabled)
        );

        updateContrast();
    });

    translatePage();

    restoreSavedLogin();

    updateFontSize();

    updateContrast();

    updateMusicPlayer();

    updateTrackDisplay(
        translations[currentLanguage].radioWaiting
    );

});
