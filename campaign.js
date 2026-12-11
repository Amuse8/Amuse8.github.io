(function () {
    const STORE_TAGS = {
        yt_ko: 'utm_source=youtube&utm_medium=channel_link',
        yt_en: 'utm_source=youtube&utm_medium=channel_link',
        ig_ko: 'utm_source=instagram&utm_medium=profile_link',
        ig_en: 'utm_source=instagram&utm_medium=profile_link'
    };
    const PLAY_PACKAGE = 'kr.amuse8.wallwallnews';

    function playReferrer(campaign) {
        return STORE_TAGS[campaign] ? `${STORE_TAGS[campaign]}&utm_campaign=${campaign}` : null;
    }

    function playUrl(campaign) {
        const url = new URL('https://play.google.com/store/apps/details');
        url.searchParams.set('id', PLAY_PACKAGE);
        const referrer = playReferrer(campaign);
        if (referrer) url.searchParams.set('referrer', referrer);
        return url.href;
    }

    const requested = new URLSearchParams(window.location.search).get('campaign');
    const campaign = Object.prototype.hasOwnProperty.call(STORE_TAGS, requested) ? requested : null;

    window.WallWallCampaign = campaign ? { campaign } : undefined;
    window.WallWallStores = { campaign, playPackage: PLAY_PACKAGE, playReferrer, playUrl };
    if (!campaign) return;

    const appStore = new URL('https://apps.apple.com/app/apple-store/id6755675499');
    appStore.searchParams.set('pt', '128291906');
    appStore.searchParams.set('ct', campaign);
    appStore.searchParams.set('mt', '8');
    const googlePlay = playUrl(campaign);

    document.querySelectorAll('.app-link').forEach(anchor => {
        const destination = new URL(anchor.href);
        if (destination.hostname === 'apps.apple.com') anchor.href = appStore.href;
        if (destination.hostname === 'play.google.com') anchor.href = googlePlay;
    });
})();
