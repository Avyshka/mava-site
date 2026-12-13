(function () {
    "use strict";

    const STORAGE_KEY = "privacy:consent";
    const CONSENT_VERSION = 1;

    const revokeListeners = [];

    const pageUrl = new URL(window.location.href);

    let consent = pageUrl.searchParams.get("analytics") === "off"
        ? {version: CONSENT_VERSION, analytics: false}
        : loadConsent();

    let isGameStarted = false;

    const overlay = document.getElementById("privacy-overlay");
    const dialog = document.getElementById("privacy-dialog");
    const acceptButton = document.getElementById("privacy-accept");
    const declineButton = document.getElementById("privacy-decline");
    const settingsButton = document.getElementById("privacy-settings");
    const reloadNotice = document.getElementById("privacy-reload-notice");
    const storageNotice = document.getElementById("privacy-storage-notice");
    const cancelButton = document.getElementById("privacy-cancel");
    const canvas = document.getElementById("GameCanvas");
    let canvasWasInert = false;
    let isReloading = false;

    function loadConsent() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);

            if (!raw) {
                return null;
            }

            const saved = JSON.parse(raw);

            if (
                !saved ||
                saved.version !== CONSENT_VERSION ||
                typeof saved.analytics !== "boolean"
            ) {
                return null;
            }

            return saved;
        } catch (error) {
            return null;
        }
    }

    function saveConsent(analytics) {
        consent = {
            version: CONSENT_VERSION,
            analytics: analytics
        };

        try {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(consent)
            );
            return true;
        } catch (error) {
            return false;
        }
    }

    function reloadGame(forceAnalyticsOff) {
        isReloading = true;
        const url = new URL(window.location.href);

        if (forceAnalyticsOff) {
            url.searchParams.set("analytics", "off");
        } else {
            url.searchParams.delete("analytics");
        }

        if (url.href === window.location.href) {
            window.location.reload();
        } else {
            window.location.replace(url.href);
        }
    }

    function isAnalyticsAllowed() {
        return consent !== null &&
            consent.analytics === true;
    }

    function onAnalyticsRevoked(listener) {
        revokeListeners.push(listener);
    }

    function notifyAnalyticsRevoked() {
        for (const listener of revokeListeners) {
            try {
                listener();
            } catch (error) {
                console.error(error);
            }
        }
    }

    function showDialog() {
        if (isReloading || !overlay.hidden) {
            return;
        }

        reloadNotice.hidden = !isGameStarted;
        cancelButton.hidden = !isGameStarted;
        storageNotice.hidden = true;

        if (canvas) {
            canvasWasInert = canvas.inert;
            canvas.inert = true;
        }
        overlay.hidden = false;
        settingsButton.hidden = true;

        dialog.focus();
    }

    function hideDialog() {
        if (!overlay.hidden && canvas) {
            canvas.inert = canvasWasInert;
        }

        overlay.hidden = true;
        settingsButton.hidden = false;
    }

    function startGame() {
        if (isGameStarted) {
            return;
        }

        isGameStarted = true;
        hideDialog();

        const script = document.createElement("script");
        script.src = gameBundle;

        document.body.appendChild(script);
    }

    function cancelDialog() {
        if (!isGameStarted || isReloading) {
            return;
        }

        hideDialog();
        settingsButton.focus();
    }

    function applyConsent(analytics) {
        if (isReloading) {
            return;
        }

        storageNotice.hidden = true;

        const previousConsent = consent;
        const wasAllowed = isAnalyticsAllowed();
        const saved = saveConsent(analytics);

        if (!isGameStarted) {
            startGame();
            return;
        }

        if (wasAllowed && !analytics) {
            if (!saved) {
                // Best effort: remove any stale persisted permission.
                try {
                    localStorage.removeItem(STORAGE_KEY);
                } catch (error) {
                    // The URL fallback still disables analytics on reload.
                }
            }

            notifyAnalyticsRevoked();
            reloadGame(!saved);
            return;
        }

        if (!wasAllowed && analytics) {
            // Do not enable analytics in the current page before reload.
            consent = previousConsent;

            if (!saved) {
                storageNotice.hidden = false;
                return;
            }

            reloadGame(false);
            return;
        }

        cancelDialog();
    }

    const gameBundle =
        document.currentScript.dataset.gameBundle;

    window.privacyConsent = {
        isAnalyticsAllowed: isAnalyticsAllowed,
        onAnalyticsRevoked: onAnalyticsRevoked
    };

    acceptButton.addEventListener("click", function () {
        applyConsent(true);
    });

    declineButton.addEventListener("click", function () {
        applyConsent(false);
    });

    settingsButton.addEventListener("click", showDialog);
    cancelButton.addEventListener("click", cancelDialog);

    dialog.addEventListener("keydown", function (event) {
        event.stopPropagation();

        if (event.key === "Escape") {
            event.preventDefault();
            cancelDialog();
            return;
        }

        if (event.key !== "Tab") {
            return;
        }

        const focusable = Array.from(
            dialog.querySelectorAll("button, a[href]")
        ).filter(function (element) {
            return !element.hidden && !element.disabled;
        });

        if (focusable.length === 0) {
            return;
        }

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;

        if (!focusable.includes(active)) {
            event.preventDefault();
            (event.shiftKey ? last : first).focus();
        } else if (event.shiftKey && active === first) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && active === last) {
            event.preventDefault();
            first.focus();
        }
    });

    window.addEventListener("storage", function (event) {
        if (
            isReloading ||
            (event.key !== STORAGE_KEY && event.key !== null)
        ) {
            return;
        }

        const saved = loadConsent();

        if (isAnalyticsAllowed() && saved?.analytics !== true) {
            consent = saved;

            notifyAnalyticsRevoked();
            reloadGame(saved === null);
        }
    });

    if (consent === null) {
        showDialog();
    } else {
        startGame();
    }
})();