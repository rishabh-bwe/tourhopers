document.addEventListener("DOMContentLoaded", function () {
    // DOM Elements
    const header = document.querySelector("header");
    const toggleslideBtn = document.querySelector(".th-menu-toggle-btn");
    const cancelBtn = document.querySelector(".cancel-btn");
    const headerUl = document.querySelector("header .th-menu ul");
    const searchIcon = document.querySelector(".mob-search-btn");
    const searchForm = document.querySelector(".th-menu-search-form");
    const mybutton = document.getElementById("scroll_to_top");
    const cartPanel = document.getElementById("cart-panel");
    const cartBackdrop = document.getElementById("cart-backdrop");
    const cartSlide = document.getElementById("cart-slide");
    const openCartBtns = document.querySelectorAll(".open-cart");
    const closeCartBtn = document.getElementById("close-cart");
    const navDropdowns = document.querySelectorAll(".th-dropdown");
    const detailsElements = document.querySelectorAll("details");
    const summaryElements = document.querySelectorAll("summary");
    const searchInput = document.getElementById("searchInput");
    const faqs = document.querySelectorAll(".th-faqs details");
    const faqContainer = document.querySelector(".th-faqs");

    let svg1 = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M7.333 12.667A5.333 5.333 0 1 0 7.333 2a5.333 5.333 0 0 0 0 10.667ZM14 14l-2.9-2.9" stroke-width="2" stroke="#000" stroke-linecap="round" stroke-linejoin="round"></path></svg>';
    let svg2 = '<svg xmlns="http://www.w3.org/2000/svg" height="16" width="16" viewBox="0 0 384 512"><path d="M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z"/></svg>';
    let isSvg1 = true;

    // Utility Functions
    function disableScroll() {
        document.body.classList.add("overflow-hidden");
    }

    function enableScroll() {
        document.body.classList.remove("overflow-hidden");
    }

    // Search Input
    searchInput?.addEventListener("input", () => {
        const query = searchInput.value.toLowerCase().trim();
        let found = false;

        faqs.forEach((faq) => {
            const text = faq.textContent.toLowerCase();
            const summary = faq.querySelector("summary");
            const content = faq.querySelector("div");

            if (text.includes(query)) {
                faq.style.display = "";
                found = true;

                const highlight = (element) => {
                    element.innerHTML = element.textContent.replace(
                        new RegExp(`(${query})`, "gi"),
                        "<mark>$1</mark>"
                    );
                };
                highlight(summary);
                highlight(content);
            } else {
                faq.style.display = "none";
            }
        });

        let noMatchMessage = document.getElementById("noMatchMessage");
        if (!found) {
            if (!noMatchMessage) {
                noMatchMessage = document.createElement("p");
                noMatchMessage.id = "noMatchMessage";
                noMatchMessage.textContent = "No matching data found";
                noMatchMessage.style.color = "red";
                noMatchMessage.style.textAlign = "center";
                faqContainer?.appendChild(noMatchMessage);
            }
        } else {
            noMatchMessage?.remove();
        }
    });

    // Sticky Header
    header &&
        window.addEventListener("scroll", function () {
            header.classList.toggle("sticky-header", window.scrollY > 0);
        });

    document.querySelectorAll('input[type="number"]').forEach(function (input) {
        input.addEventListener("keydown", function (e) {
            if (e.key === "ArrowUp" || e.key === "ArrowDown") {
                e.preventDefault();
            }
        });
    });

    // Cart Panel
    if (
        cartPanel &&
        cartBackdrop &&
        cartSlide &&
        openCartBtns.length &&
        closeCartBtn
    ) {
        function openCart() {
            disableScroll();
            cartPanel.classList.remove("hidden");
            requestAnimationFrame(() => {
                cartBackdrop.classList.replace("opacity-0", "opacity-100");
                cartSlide.classList.replace(
                    "translate-x-full",
                    "translate-x-0"
                );
            });
        }

        function closeCart() {
            cartBackdrop.classList.replace("opacity-100", "opacity-0");
            cartSlide.classList.replace("translate-x-0", "translate-x-full");
            cartSlide.addEventListener(
                "transitionend",
                () => cartPanel.classList.add("hidden"),
                { once: true }
            );
            enableScroll();
        }

        openCartBtns.forEach((btn) => btn.addEventListener("click", openCart));
        closeCartBtn.addEventListener("click", closeCart);
    }

    // Mobile Search Form
    searchIcon?.addEventListener("click", function () {
        searchIcon.innerHTML = isSvg1 ? svg2 : svg1;
        isSvg1 = !isSvg1;
        searchForm?.classList.toggle("search-bar-show");
    });

    // Mobile Navigation
    if (toggleslideBtn && cancelBtn && headerUl) {
        function toggleButtons() {
            const backDrop = document.querySelector(".back-drop");
            const isVisible = headerUl.classList.toggle("show-ul");

            if (isVisible) {
                const newBackDrop = document.createElement("div");
                header.appendChild(newBackDrop);
                newBackDrop.classList.add("back-drop");
                disableScroll();

                newBackDrop.addEventListener("click", function () {
                    headerUl.classList.remove("show-ul");
                    newBackDrop.remove();
                    enableScroll();
                });
            } else {
                backDrop?.remove();
                enableScroll();
            }
        }

        toggleslideBtn.addEventListener("click", toggleButtons);
        cancelBtn.addEventListener("click", toggleButtons);
    }

    // Navigation Dropdowns
    navDropdowns.forEach((parentDropdown) => {
        parentDropdown.addEventListener("click", function () {
            this.classList.toggle("showMenu");
        });

        const subDropdowns = parentDropdown.querySelectorAll(".th-dropdown ul");
        subDropdowns.forEach((subDropdown) => {
            subDropdown.addEventListener("click", (event) =>
                event.stopPropagation()
            );
        });
    });

    document.addEventListener("click", (e) => {
        navDropdowns.forEach((dropdown) => {
            if (!dropdown.contains(e.target)) {
                dropdown.classList.remove("showMenu");
            }
        });
    });

    // Scroll to Top
    mybutton &&
        window.addEventListener("scroll", function () {
            const scrollTop =
                document.body.scrollTop || document.documentElement.scrollTop;

            if (scrollTop > 100) {
                mybutton.style.display = "grid";
            } else {
                mybutton.style.display = "none";
            }
        });

    mybutton?.addEventListener("click", function () {
        document.body.scrollTop = 0;
        document.documentElement.scrollTop = 0;
    });

    // Accordion
    summaryElements.forEach((summary, index) => {
        summary.addEventListener("click", () => {
            detailsElements.forEach((details, i) => {
                if (i !== index) details.open = false;
            });
        });
    });

    window.initTHDatePicker = function (inputId, tourId, calendarData) {

        const getCacheKey = (year, month) => {
            return `${year}-${month + 1}`;
        };

        const allowCurrency = ['INR', 'USD', 'EUR', 'GBP'];

        let currentCalendar = JSON.parse(calendarData.calender);
        let currentCurrency = calendarData.currency;

        const availabilityCalendarCache = {
            [getCacheKey(new Date().getFullYear(), new Date().getMonth())]: {
                calender: currentCalendar,
                currency: currentCurrency
            }
        };

        let abortController = null;

        const getEnabledDates = (calendarData) => {
            return Object.entries(calendarData).map(([date, details]) => (
                details.available ? date : null
            )).filter(Boolean);
        };

        const formatPrice = (amount) => {
            const formatConfig = {
                ...(allowCurrency.includes(currentCurrency) ? { style: 'currency', currency: currentCurrency } : {}),
                notation: 'compact',
                maximumFractionDigits: 1
            };
            return Intl.NumberFormat(navigator.language, formatConfig).format(amount);
        };

        const fetchAvailability = async (payload, bustCache = false) => {

            const { year, month, optionId } = payload;

            if (!year || !month) {
                console.error('Invalid year or month provided');
                return [];
            }

            const cacheKey = getCacheKey(year, month);

            if (bustCache) {
                Object.keys(availabilityCalendarCache).forEach(key => delete availabilityCalendarCache[key]);
            }

            // Return cached data if available
            if (availabilityCalendarCache[cacheKey]) {
                const { calender, currency } = availabilityCalendarCache[cacheKey];
                currentCalendar = calender;
                currentCurrency = currency;
                return getEnabledDates(currentCalendar);
            }

            // Abort previous request
            if (abortController) {
                abortController.abort();
            }
            abortController = new AbortController();

            try {

                let url = `/api/availability-calendar?year=${year}&month=${month + 1}&tourId=${tourId}`;
                if (optionId) {
                    url += `&optionId=${optionId}`;
                }

                const res = await fetch(url, { signal: abortController.signal });
                const { data } = await res.json();

                // Save to cache
                availabilityCalendarCache[cacheKey] = {
                    calender: data.calender,
                    currency: data.currency
                };

                currentCalendar = data.calender;
                currentCurrency = data.currency;

                return getEnabledDates(currentCalendar);
            } catch (e) {
                if (e.name === 'AbortError') return [];
                console.error('Fetch error:', e);
                return [];
            }
        };

        flatpickr(`#${inputId}`, {
            enableTime: false,
            dateFormat: 'Y-m-d',
            altInput: true,
            altFormat: 'F j, Y',
            disableMobile: 'true',
            minDate: 'today',
            static: true,
            maxDate: new Date(new Date().getFullYear(), 11, 31),
            enable: getEnabledDates(currentCalendar),
            onReady: function () {
                document.addEventListener("optionChange", (e) => {
                    const fp = this;
                    fp.clear();

                    const year = fp.currentYear;
                    const month = fp.currentMonth;

                    fp.calendarContainer.querySelectorAll('.flatpickr-day').forEach(day => day.classList.add('flatpickr-disabled', 'flatpickr-loading'));

                    fetchAvailability({ year, month, optionId: e.detail.optionId }, true).then(enabledDates => {
                        fp.set('enable', enabledDates);
                        fp.redraw();
                    });
                });
            },
            onDayCreate: function (dObj, dStr, fp, dayElem) {
                const dateStr = fp.formatDate(dayElem.dateObj, 'Y-m-d');
                const details = currentCalendar[dateStr];
                const priceElem = document.createElement('span');
                priceElem.className = 'price-info';

                if (details) {
                    priceElem.textContent = formatPrice(details.retail);
                    dayElem.classList.remove('flatpickr-loading');
                } else if (dayElem.classList.contains('flatpickr-loading')) {
                    priceElem.textContent = '';
                }

                dayElem.appendChild(priceElem);
            },

            onChange: function (selectedDates, dateStr) {
                this.element.value = dateStr;
            },

            onMonthChange: async function (selectedDates, dateStr, instance) {
                // Add loading class to all days
                instance.calendarContainer.querySelectorAll('.flatpickr-day').forEach(day => day.classList.add('flatpickr-loading'));

                // Fetch new data
                const payload = {
                    year: instance.currentYear,
                    month: instance.currentMonth,
                };

                const selectedOption = document.getElementById('selected_option');

                if (selectedOption && selectedOption.dataset.optionId) {
                    payload.optionId = selectedOption.dataset.optionId;
                }

                const newEnabledDates = await fetchAvailability(payload);

                // Update enabled dates and redraw
                instance.set('enable', newEnabledDates);
                instance.redraw();
            },
        });
    };

    // cart countdown
    const timers = document.querySelectorAll(".countdown");
    timers.forEach((timer) => {
        var expiresAt = new Date(timer.dataset.expiresAt).getTime();
        var x = setInterval(function () {
            var now = new Date().getTime();
            var distance = expiresAt - now;

            if (distance < 0) {
                clearInterval(x);
                timer.textContent = "EXPIRED";
                return;
            }

            var minutes = Math.floor(
                (distance % (1000 * 60 * 60)) / (1000 * 60)
            );
            var seconds = Math.floor((distance % (1000 * 60)) / 1000);

            // Add leading zeros if necessary
            minutes = minutes.toString().padStart(2, "0");
            seconds = seconds.toString().padStart(2, "0");

            timer.textContent = `${minutes}m ${seconds}s`;
        }, 1000);
    });

    // Slider
    function initializeSlider(selector, options = {}) {
        const wrapper = document.querySelector(selector);
        if (!wrapper) {
            return;
        }
        const carousel = wrapper.querySelector(".carousel");
        const indicatorsContainer = wrapper.querySelector(".indicators");
        const carouselChildrens = carousel ? [...carousel.children] : [];
        const firstCardWidth = carousel?.querySelector(".slide")?.offsetWidth || 0;

        const spaceBetween = options.spaceBetween || 16;
        const slidePreview = options.slidePreview || 1;

        let isDragging = false,
            isAutoPlay = true,
            startX,
            startScrollLeft,
            timeoutId,
            activeIndicator;

        if (carousel) {
            const dragStart = (e) => {
                isDragging = true;
                carousel.classList.add("dragging");
                startX = e.pageX;
                startScrollLeft = carousel.scrollLeft;
            };

            const dragging = (e) => {
                if (!isDragging) return;
                carousel.scrollLeft = startScrollLeft - (e.pageX - startX);
            };

            const dragStop = () => {
                isDragging = false;
                carousel.classList.remove("dragging");
            };

            const autoPlay = () => {
                if (window.innerWidth < 800 || !isAutoPlay) return;
                timeoutId = setTimeout(
                    () =>
                        (carousel.scrollLeft += firstCardWidth + spaceBetween),
                    1000
                );
            };
            // autoPlay();

            function updateActiveIndicator() {
                const scrollLeft = carousel.scrollLeft;

                const indicators =
                    indicatorsContainer?.querySelectorAll(".indicator");
                if (!indicators) return;

                const activeIndex = Math.round(
                    scrollLeft / (firstCardWidth + spaceBetween)
                );
                const indicator = indicators[activeIndex];
                if (indicator) {
                    setActiveIndicator(indicator);
                }
            }

            carousel.addEventListener("scroll", updateActiveIndicator);
            carousel.addEventListener("mousedown", dragStart);
            carousel.addEventListener("mousemove", dragging);
            document.addEventListener("mouseup", dragStop);
            wrapper?.addEventListener("mouseenter", () =>
                clearTimeout(timeoutId)
            );
            wrapper?.addEventListener("mouseleave", autoPlay);

            // Create indicators
            let totalIndicators = Math.max(
                1,
                carouselChildrens.length - slidePreview + 1
            );

            for (let i = 0; i < totalIndicators; i++) {
                const indicator = document.createElement("div");
                indicator.classList.add("indicator");
                if (i === 0) {
                    indicator.classList.add("active");
                    activeIndicator = indicator;
                }
                indicator.addEventListener("click", () => {
                    carousel.scrollLeft = i * firstCardWidth + spaceBetween;
                    setActiveIndicator(indicator);
                });
                indicatorsContainer?.appendChild(indicator);
            }

            // Function to set active indicator
            const setActiveIndicator = (indicator) => {
                activeIndicator?.classList.remove("active");
                indicator.classList.add("active");
                activeIndicator = indicator;
            };
        }
    }

    initializeSlider(".top-places", {
        spaceBetween: 16,
        slidePreview: 5,
    });
    initializeSlider(".reviews", {
        spaceBetween: 16,
        slidePreview: 3,
    });

    function toggleAccordion(expand, toggle) {
        const toggleBtns = document.querySelectorAll(toggle);
        const expandSecs = document.querySelectorAll(expand);
        toggleBtns.forEach((toggleBtn, index) => {
            const expandSec = expandSecs[index];

            // console.log(expandSecs[index]);
            toggleBtn.addEventListener('click', function () {
                expandSec.classList.toggle('expanded');

                if (expandSec.classList.contains('expanded')) {
                    toggleBtn.textContent = 'Show Less';
                } else {
                    toggleBtn.textContent = 'Show More';
                }
            });
        });
    }

    toggleAccordion(".route .route-stops", ".all-routes .route .toggleBtn");
    toggleAccordion(".itinerary-list", ".itinerary .toggleBtn");
});

document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("p[data-lines]").forEach(p => {
        const lines = p.dataset.lines || 2;

        // apply clamp (default)
        p.style.setProperty("display", "-webkit-box", "important");
        p.style.setProperty("-webkit-line-clamp", lines);
        p.style.setProperty("-webkit-box-orient", "vertical");
        p.style.setProperty("overflow", "hidden");

        // create button
        const btn = document.createElement("span");
        btn.className = "readmore-btn";
        btn.textContent = " Read More";

        let expanded = false;

        btn.addEventListener("click", () => {
            expanded = !expanded;

            if (expanded) {
                // expanded state
                p.style.setProperty("display", "block", "important");
                p.style.setProperty("-webkit-line-clamp", "unset");
                p.style.setProperty("-webkit-box-orient", "unset");
                p.style.setProperty("overflow", "visible");
                btn.textContent = " Read Less";
            } else {
                // collapsed state
                p.style.setProperty("display", "-webkit-box", "important");
                p.style.setProperty("-webkit-line-clamp", lines);
                p.style.setProperty("-webkit-box-orient", "vertical");
                p.style.setProperty("overflow", "hidden");
                btn.textContent = " Read More";
            }
        });

        p.insertAdjacentElement("afterend", btn);
    });
});