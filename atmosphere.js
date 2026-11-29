/* ==========================================================================
   M.A.G.U.S. ATMOSPHERE.JS
   Közös interaktív atmoszféra-réteg az összes oldalhoz.

   Használat:
   <script src="atmosphere.js"></script>

   A body egyik értéke:
   data-atmosphere="ynev"
   data-atmosphere="classes"
   data-atmosphere="peoples"
   data-atmosphere="magic"
   data-atmosphere="roleplay"
   data-atmosphere="universe"
   data-atmosphere="history"
   data-atmosphere="adventure"
   ========================================================================== */


(() => {

    "use strict";


    /* ======================================================================
       01. ALAP
       ====================================================================== */

    const body =
        document.body;


    if (
        !body ||
        !body.dataset.atmosphere
    ) {

        return;

    }


    const atmosphere =
        body.dataset.atmosphere;


    const prefersReducedMotion =
        window.matchMedia &&
        window
            .matchMedia(
                "(prefers-reduced-motion: reduce)"
            )
            .matches;


    const isTouchDevice =
        window.matchMedia &&
        window
            .matchMedia(
                "(pointer: coarse)"
            )
            .matches;


    const clamp =
        (
            value,
            min,
            max
        ) =>

            Math.min(
                Math.max(
                    value,
                    min
                ),
                max
            );


    const qs =
        (
            selector,
            parent = document
        ) =>

            parent.querySelector(
                selector
            );


    const qsa =
        (
            selector,
            parent = document
        ) =>

            [
                ...parent.querySelectorAll(
                    selector
                )
            ];


    const create =
        (
            tag,
            className = ""
        ) => {


            const element =
                document.createElement(
                    tag
                );


            if (
                className
            ) {

                element.className =
                    className;

            }


            return element;

        };



    /* ======================================================================
       02. ATMOSZFÉRA ROOT
       ====================================================================== */

    const fxRoot =
        create(
            "div",
            "magusAtmosphereRoot"
        );


    Object.assign(

        fxRoot.style,

        {

            position:
                "fixed",

            inset:
                "0",

            zIndex:
                "45",

            pointerEvents:
                "none",

            overflow:
                "hidden"

        }

    );


    body.appendChild(
        fxRoot
    );



    /* ======================================================================
       03. KURZOR FÉNY
       ====================================================================== */

    const cursorGlow =
        create(
            "div",
            "magusCursorGlow"
        );


    Object.assign(

        cursorGlow.style,

        {

            position:
                "absolute",

            width:
                "520px",

            height:
                "520px",

            borderRadius:
                "50%",

            left:
                "50%",

            top:
                "50%",

            background:

                "radial-gradient(circle, rgba(93,166,136,.08) 0%, rgba(190,144,71,.04) 32%, transparent 68%)",

            filter:
                "blur(16px)",

            opacity:
                ".52",

            transition:
                "opacity .35s ease",

            willChange:
                "transform"

        }

    );


    if (
        !isTouchDevice &&
        !prefersReducedMotion
    ) {

        fxRoot.appendChild(
            cursorGlow
        );

    }



    /* ======================================================================
       04. SEGÉDRÉTEGEK
       ====================================================================== */

    const addDustLayer =
        () => {


            if (
                !qs(
                    ".atmoDust"
                )
            ) {


                const dust =
                    create(
                        "div",
                        "atmoDust"
                    );


                body.appendChild(
                    dust
                );

            }

        };


    const addCandle =
        side => {


            const selector =
                `.atmoCandle--${side}`;


            if (
                !qs(
                    selector
                )
            ) {


                const candle =
                    create(
                        "div",
                        `atmoCandle atmoCandle--${side}`
                    );


                body.appendChild(
                    candle
                );

            }

        };


    const addPsiAura =
        () => {


            if (
                !qs(
                    ".atmoPsiAura"
                )
            ) {


                const aura =
                    create(
                        "div",
                        "atmoPsiAura"
                    );


                body.appendChild(
                    aura
                );

            }

        };


    const addMapGlow =
        () => {


            if (
                !qs(
                    ".atmoMapGlow"
                )
            ) {


                const glow =
                    create(
                        "div",
                        "atmoMapGlow"
                    );


                body.appendChild(
                    glow
                );

            }

        };



    /* ======================================================================
       05. OLDALTÍPUSONKÉNTI ATMOSZFÉRA
       ====================================================================== */

    if (
        !prefersReducedMotion
    ) {


        switch (
            atmosphere
        ) {


            case "ynev":

                addDustLayer();

                addMapGlow();

                break;


            case "classes":

                addDustLayer();

                break;


            case "peoples":

                addDustLayer();

                break;


            case "magic":

                addDustLayer();

                addPsiAura();

                break;


            case "roleplay":

                addDustLayer();

                addCandle(
                    "left"
                );

                addCandle(
                    "right"
                );

                break;


            case "universe":

                addDustLayer();

                addCandle(
                    "left"
                );

                addCandle(
                    "right"
                );

                break;


            case "history":

                addDustLayer();

                addCandle(
                    "left"
                );

                addCandle(
                    "right"
                );

                break;


            case "adventure":

                addDustLayer();

                addCandle(
                    "left"
                );

                break;

        }

    }



    /* ======================================================================
       06. DINAMIKUS RÉSZECSKÉK
       ====================================================================== */

    const particleContainer =
        create(
            "div",
            "magusParticleContainer"
        );


    Object.assign(

        particleContainer.style,

        {

            position:
                "absolute",

            inset:
                "0",

            overflow:
                "hidden",

            pointerEvents:
                "none"

        }

    );


    fxRoot.appendChild(
        particleContainer
    );


    const atmosphereParticleCount = {

        ynev:
            18,

        classes:
            14,

        peoples:
            15,

        magic:
            28,

        roleplay:
            18,

        universe:
            15,

        history:
            13,

        adventure:
            22

    };


    const particleCount =

        prefersReducedMotion

            ? 0

            : (
                atmosphereParticleCount[
                    atmosphere
                ] || 15
            );



    function createParticle() {


        const particle =
            create(
                "span",
                "magusParticle"
            );


        const size =
            1 +
            Math.random() * 2.2;


        const x =
            Math.random() * 100;


        const y =
            85 +
            Math.random() * 25;


        const duration =
            15 +
            Math.random() * 22;


        const delay =
            -(
                Math.random() *
                duration
            );


        const drift =
            -30 +
            Math.random() * 75;


        const opacity =
            .12 +
            Math.random() * .42;


        const warmChance =
            Math.random() >
            .55;


        const particleColor =

            warmChance

                ? "rgba(215,181,111,.72)"

                : "rgba(94,174,142,.58)";


        Object.assign(

            particle.style,

            {

                position:
                    "absolute",

                left:
                    `${x}%`,

                top:
                    `${y}%`,

                width:
                    `${size}px`,

                height:
                    `${size}px`,

                borderRadius:
                    "50%",

                background:
                    particleColor,

                opacity:
                    String(
                        opacity
                    ),

                boxShadow:
                    `0 0 ${4 + size * 3}px ${particleColor}`,

                animation:
                    `magusParticleFloat ${duration}s linear ${delay}s infinite`,

                "--particle-drift":
                    `${drift}px`,

                willChange:
                    "transform, opacity"

            }

        );


        particleContainer.appendChild(
            particle
        );

    }



    if (
        particleCount >
        0
    ) {


        const particleStyle =
            create(
                "style"
            );


        particleStyle.textContent =
            `

            @keyframes magusParticleFloat {

                0% {

                    transform:
                        translate3d(
                            0,
                            8vh,
                            0
                        )
                        scale(.7);

                    opacity:
                        0;
                }


                12% {

                    opacity:
                        .55;
                }


                50% {

                    transform:
                        translate3d(
                            calc(
                                var(--particle-drift) * .45
                            ),
                            -50vh,
                            0
                        )
                        scale(1);

                    opacity:
                        .45;
                }


                88% {

                    opacity:
                        .24;
                }


                100% {

                    transform:
                        translate3d(
                            var(--particle-drift),
                            -118vh,
                            0
                        )
                        scale(.78);

                    opacity:
                        0;
                }

            }

        `;


        document.head.appendChild(
            particleStyle
        );


        for (
            let i = 0;
            i < particleCount;
            i++
        ) {

            createParticle();

        }

    }



    /* ======================================================================
       07. EGÉR PARALLAX
       ====================================================================== */

    const parallaxBackgroundSelectors = [

        ".introBackground",

        ".background"

    ];


    const parallaxImageSelectors = [

        "#raceImage",

        "#mainImage",

        "#universeImage",

        "#historyImage",

        "#classImage",

        ".imageSide > img"

    ];


    const parallaxBackgrounds =

        parallaxBackgroundSelectors

            .flatMap(

                selector =>
                    qsa(
                        selector
                    )

            );


    const parallaxImages =

        parallaxImageSelectors

            .flatMap(

                selector =>
                    qsa(
                        selector
                    )

            );



    let mouseTargetX =
        0;


    let mouseTargetY =
        0;


    let mouseCurrentX =
        0;


    let mouseCurrentY =
        0;


    let glowCurrentX =
        window.innerWidth /
        2;


    let glowCurrentY =
        window.innerHeight /
        2;


    let glowTargetX =
        glowCurrentX;


    let glowTargetY =
        glowCurrentY;



    function handlePointerMove(
        event
    ) {


        const nx =

            event.clientX /
            window.innerWidth -
            .5;


        const ny =

            event.clientY /
            window.innerHeight -
            .5;


        mouseTargetX =

            clamp(
                nx,
                -.5,
                .5
            );


        mouseTargetY =

            clamp(
                ny,
                -.5,
                .5
            );


        glowTargetX =
            event.clientX;


        glowTargetY =
            event.clientY;


        if (
            cursorGlow
        ) {

            cursorGlow.style.opacity =
                ".60";

        }

    }



    function handlePointerLeave() {


        mouseTargetX =
            0;


        mouseTargetY =
            0;


        if (
            cursorGlow
        ) {

            cursorGlow.style.opacity =
                ".28";

        }

    }



    function renderParallax() {


        mouseCurrentX +=

            (
                mouseTargetX -
                mouseCurrentX
            ) *
            .055;


        mouseCurrentY +=

            (
                mouseTargetY -
                mouseCurrentY
            ) *
            .055;


        glowCurrentX +=

            (
                glowTargetX -
                glowCurrentX
            ) *
            .085;


        glowCurrentY +=

            (
                glowTargetY -
                glowCurrentY
            ) *
            .085;



        parallaxBackgrounds.forEach(

            background => {


                background.style.setProperty(

                    "--magus-parallax-x",

                    `${mouseCurrentX * -12}px`

                );


                background.style.setProperty(

                    "--magus-parallax-y",

                    `${mouseCurrentY * -8}px`

                );


                background.style.filter =

                    `brightness(${
                        .965 +
                        Math.abs(
                            mouseCurrentX
                        ) *
                        .02
                    }) contrast(1.025)`;

            }

        );



        parallaxImages.forEach(

            image => {


                if (
                    image.classList.contains(
                        "switching"
                    )
                ) {

                    return;

                }


                image.style.objectPosition =

                    `${
                        50 +
                        mouseCurrentX * 2.8
                    }% ${
                        50 +
                        mouseCurrentY * 2.2
                    }%`;

            }

        );



        if (
            cursorGlow &&
            !isTouchDevice
        ) {


            cursorGlow.style.transform =

                `translate3d(
                    ${glowCurrentX - 260}px,
                    ${glowCurrentY - 260}px,
                    0
                )`;

        }



        requestAnimationFrame(
            renderParallax
        );

    }



    if (
        !isTouchDevice &&
        !prefersReducedMotion
    ) {


        window.addEventListener(

            "pointermove",

            handlePointerMove,

            {
                passive: true
            }

        );


        document
            .documentElement
            .addEventListener(

                "mouseleave",

                handlePointerLeave

            );


        requestAnimationFrame(
            renderParallax
        );

    }



    /* ======================================================================
       08. 3D KÁRTYA HOVER
       ====================================================================== */

    const tiltSelectors = [

        ".introCard",

        ".pillar",

        ".publicationCard",

        ".creatorCard",

        ".legacyCard"

    ];


    const tiltCards =

        tiltSelectors

            .flatMap(

                selector =>
                    qsa(
                        selector
                    )

            );



    if (
        !isTouchDevice &&
        !prefersReducedMotion
    ) {


        tiltCards.forEach(

            card => {


                card.style.transformStyle =
                    "preserve-3d";


                card.style.perspective =
                    "900px";


                card.addEventListener(

                    "pointermove",

                    event => {


                        const rect =
                            card
                                .getBoundingClientRect();


                        const x =

                            (
                                event.clientX -
                                rect.left
                            ) /
                            rect.width;


                        const y =

                            (
                                event.clientY -
                                rect.top
                            ) /
                            rect.height;


                        const rotateY =

                            (
                                x -
                                .5
                            ) *
                            3.4;


                        const rotateX =

                            (
                                .5 -
                                y
                            ) *
                            2.8;


                        card.style.transform =

                            `translateY(-4px)
                             rotateX(${rotateX}deg)
                             rotateY(${rotateY}deg)`;

                    }

                );


                card.addEventListener(

                    "pointerleave",

                    () => {


                        card.style.transform =
                            "";

                    }

                );

            }

        );

    }



    /* ======================================================================
       09. KATTINTÁSI FÉNY
       ====================================================================== */

    const interactiveButtons =
        qsa(
            `
            .backButton,
            .menuItem,
            .introCard,
            .pillar,
            .raceButton,
            .topicButton,
            .entryButton,
            .eraButton,
            .categoryButton,
            .sectionButton,
            .mainButton,
            .viewButton,
            .filterButton,
            .publicationCard
            `
        );



    function addClickGlow(
        target,
        event
    ) {


        const rect =
            target
                .getBoundingClientRect();


        const x =
            event.clientX -
            rect.left;


        const y =
            event.clientY -
            rect.top;


        const glow =
            create(
                "span",
                "magusClickGlow"
            );


        Object.assign(

            glow.style,

            {

                position:
                    "absolute",

                left:
                    `${x}px`,

                top:
                    `${y}px`,

                width:
                    "8px",

                height:
                    "8px",

                marginLeft:
                    "-4px",

                marginTop:
                    "-4px",

                borderRadius:
                    "50%",

                pointerEvents:
                    "none",

                zIndex:
                    "20",

                background:

                    "radial-gradient(circle, rgba(229,199,132,.24), rgba(88,178,140,.10) 45%, transparent 72%)",

                transform:
                    "scale(.4)",

                opacity:
                    ".9",

                animation:
                    "magusClickGlowAnim .55s ease-out forwards"

            }

        );


        const computedPosition =
            getComputedStyle(
                target
            ).position;


        if (
            computedPosition ===
            "static"
        ) {

            target.style.position =
                "relative";

        }


        target.style.overflow =
            "hidden";


        target.appendChild(
            glow
        );


        setTimeout(

            () => {

                glow.remove();

            },

            650

        );

    }



    if (
        !prefersReducedMotion
    ) {


        const rippleStyle =
            create(
                "style"
            );


        rippleStyle.textContent =
            `

            @keyframes magusClickGlowAnim {

                from {

                    transform:
                        scale(.4);

                    opacity:
                        .9;
                }

                to {

                    transform:
                        scale(18);

                    opacity:
                        0;
                }

            }

        `;


        document.head.appendChild(
            rippleStyle
        );



        interactiveButtons.forEach(

            target => {


                target.addEventListener(

                    "pointerdown",

                    event => {


                        addClickGlow(
                            target,
                            event
                        );

                    }

                );

            }

        );

    }



    /* ======================================================================
       10. MÁGIA – PSZI AURA
       ====================================================================== */

    function updateMagicAuraVisibility() {


        const aura =
            qs(
                ".atmoPsiAura"
            );


        if (
            !aura
        ) {

            return;

        }


        const psiIsActive =

            qsa(
                ".sectionButton.active, .categoryButton.active, .mainButton.active"
            )

                .some(

                    button =>

                        /PSZI/i
                            .test(
                                button.textContent
                            )

                );


        aura.style.opacity =

            psiIsActive

                ? "1"

                : ".20";

    }



    if (
        atmosphere ===
        "magic"
    ) {


        updateMagicAuraVisibility();


        document.addEventListener(

            "click",

            () => {


                setTimeout(

                    updateMagicAuraVisibility,

                    80

                );

            }

        );

    }



    /* ======================================================================
       11. KÉPBETÖLTÉSI FADE
       ====================================================================== */

    const watchedImages =
        qsa(
            `
            #raceImage,
            #mainImage,
            #universeImage,
            #historyImage,
            #classImage,
            .imageSide img
            `
        );



    watchedImages.forEach(

        image => {


            image.addEventListener(

                "load",

                () => {


                    if (
                        prefersReducedMotion
                    ) {

                        return;

                    }


                    image.animate(

                        [

                            {

                                opacity:
                                    .35,

                                filter:
                                    "brightness(.72) blur(2px)"

                            },

                            {

                                opacity:
                                    1,

                                filter:
                                    "brightness(.98) blur(0px)"

                            }

                        ],

                        {

                            duration:
                                620,

                            easing:
                                "ease-out"

                        }

                    );

                }

            );

        }

    );



    /* ======================================================================
       12. LÁTHATÓSÁG – ANIMÁCIÓK PAUSE
       ====================================================================== */

    function setAnimationState(
        paused
    ) {


        const state =

            paused

                ? "paused"

                : "running";


        qsa(
            `
            .magusParticle,
            .atmoDust,
            .atmoCandle,
            .atmoPsiAura,
            .atmoMapGlow
            `
        )

            .forEach(

                element => {


                    element.style.animationPlayState =
                        state;

                }

            );

    }



    document.addEventListener(

        "visibilitychange",

        () => {


            setAnimationState(
                document.hidden
            );

        }

    );



    /* ======================================================================
       13. KISEBB ABLAK – TERHELÉSCSÖKKENTÉS
       ====================================================================== */

    const lowPowerMode =

        window.innerWidth <
        900 ||

        window.innerHeight <
        650;



    if (
        lowPowerMode
    ) {


        particleContainer.style.opacity =
            ".55";


        const dust =
            qs(
                ".atmoDust"
            );


        if (
            dust
        ) {

            dust.style.opacity =
                ".18";

        }


        const glow =
            qs(
                ".magusCursorGlow"
            );


        if (
            glow
        ) {

            glow.style.opacity =
                ".32";

        }

    }



    /* ======================================================================
       14. INFO
       ====================================================================== */

    console.info(
        `[M.A.G.U.S. Atmosphere] aktív: ${atmosphere}`
    );


})();