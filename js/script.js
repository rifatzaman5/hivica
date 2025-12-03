$(document).ready(function () {
  // Toggle main navbar menu on mobile
  $("#navbarToggler").click(function (e) {
    e.stopPropagation();
    $("#navbarMenu").toggleClass("show");
    $("body").toggleClass("body-no-scroll");
    $(".mobile-menu-overlay").toggleClass("show");
  });

  // Toggle sticky navbar menu on mobile
  $("#stickyToggler").click(function (e) {
    e.stopPropagation();
    $("#stickyMenu").toggleClass("show");
    $("body").toggleClass("body-no-scroll");
    $(".mobile-menu-overlay").toggleClass("show");
  });

  // Handle dropdown menus for sticky navbar
  $(".sticky-dropdown-toggle").click(function (e) {
    e.preventDefault();
    const dropdown = $(this).closest(".nav-item-dropdown");
    const dropdownMenu = dropdown.find(".services-dropdown");

    // Check if we're in mobile or desktop view
    if ($(window).width() <= 992) {
      e.stopPropagation();
      dropdownMenu.slideToggle(300).toggleClass("show");
      dropdown.toggleClass("active");
    } else {
      // For desktop view, prevent dropdown from going off screen
      e.stopPropagation();

      // Toggle the dropdown
      if (dropdownMenu.hasClass("show")) {
        dropdownMenu.removeClass("show");
        dropdown.removeClass("active");
      } else {
        // Close all other dropdowns first
        $(".services-dropdown").removeClass("show");
        $(".nav-item-dropdown").removeClass("active");

        // Show this dropdown
        dropdownMenu.addClass("show");
        dropdown.addClass("active");
      }
    }
  });

  // Handle dropdown menus for main navbar
  $(".main-dropdown-toggle").click(function (e) {
    e.preventDefault();
    const dropdown = $(this).closest(".nav-item-dropdown");
    const dropdownMenu = dropdown.find(".services-dropdown");

    // Check if we're in mobile or desktop view
    if ($(window).width() <= 992) {
      e.stopPropagation();
      dropdownMenu.slideToggle(300).toggleClass("show");
      dropdown.toggleClass("active");
    } else {
      // For desktop view
      e.stopPropagation();

      // Toggle the dropdown
      if (dropdownMenu.hasClass("show")) {
        dropdownMenu.removeClass("show");
        dropdown.removeClass("active");
      } else {
        // Close all other dropdowns first
        $(".services-dropdown").removeClass("show");
        $(".nav-item-dropdown").removeClass("active");

        // Show this dropdown
        dropdownMenu.addClass("show");
        dropdown.addClass("active");
      }
    }
  });

  // When clicking a dropdown item in mobile view
  $(".dropdown-item").click(function (e) {
    if ($(window).width() <= 992) {
      e.stopPropagation();
      $("#navbarMenu").removeClass("show");
      $("#stickyMenu").removeClass("show");
      $("body").removeClass("body-no-scroll");
      $(".mobile-menu-overlay").removeClass("show");
    }
  });

  // When clicking a nav link in mobile view (excluding dropdown toggles)
  $(".nav-link-text")
    .not(".main-dropdown-toggle, .sticky-dropdown-toggle")
    .click(function () {
      if ($(window).width() <= 992) {
        $("#navbarMenu").removeClass("show");
        $("#stickyMenu").removeClass("show");
        $("body").removeClass("body-no-scroll");
        $(".mobile-menu-overlay").removeClass("show");
      }
    });

  // Close dropdowns when clicking outside
  $(document).click(function (e) {
    if (
      !$(e.target).closest(".nav-item-dropdown").length &&
      !$(e.target).closest("#navbarToggler").length &&
      !$(e.target).closest("#stickyToggler").length
    ) {
      $(".services-dropdown").removeClass("show");
      $(".nav-item-dropdown").removeClass("active");

      if ($(window).width() <= 992) {
        $("#navbarMenu").removeClass("show");
        $("#stickyMenu").removeClass("show");
        $("body").removeClass("body-no-scroll");
        $(".mobile-menu-overlay").removeClass("show");
      }
    }
  });

  // Close the menu when clicking on mobile menu overlay
  $(".mobile-menu-overlay").click(function () {
    $("#navbarMenu").removeClass("show");
    $("#stickyMenu").removeClass("show");
    $("body").removeClass("body-no-scroll");
    $(this).removeClass("show");
    $(".services-dropdown").removeClass("show");
    $(".nav-item-dropdown").removeClass("active");
  });

  // Handle window resize
  $(window).resize(function () {
    if ($(window).width() > 992) {
      $("#navbarMenu").removeClass("show");
      $("#stickyMenu").removeClass("show");
      $("body").removeClass("body-no-scroll");
      $(".mobile-menu-overlay").removeClass("show");

      // Reset any dropdown styles that might have been modified with slideToggle
      $(".services-dropdown").css("display", "");
    }
  });

  // Handle scroll events for sticky navbar
  var lastScrollTop = 0;
  var mainNavbarHeight = $("#mainNavbar").outerHeight();
  var scrollThreshold = 200; // When to show sticky navbar

  $(window).scroll(function () {
    var scrollTop = $(this).scrollTop();

    // Show sticky navbar when scrolling down past threshold
    if (scrollTop > scrollThreshold) {
      $("#stickyNavbar").addClass("visible");

      // If scrolled far enough, add full width to sections
      if (scrollTop > scrollThreshold + 50) {
        $("#heroSection").addClass("full-width-content");
        $("#mainContainer").addClass("no-top-padding");
      }
    } else {
      // Hide sticky navbar when scrolling back up
      $("#stickyNavbar").removeClass("visible");
      $("#heroSection").removeClass("full-width-content");
      $("#mainContainer").removeClass("no-top-padding");
    }

    lastScrollTop = scrollTop;
  });
});

$(document).ready(function () {
  // Show or hide the back to top button based on scroll position
  $(window).scroll(function () {
    if ($(this).scrollTop() > 300) {
      $("#feature-back-to-top").addClass("active");
    } else {
      $("#feature-back-to-top").removeClass("active");
    }
  });

  // Smooth scroll to top when button is clicked
  $("#feature-back-to-top").click(function () {
    $("html, body").animate({ scrollTop: 0 }, 800);
    return false;
  });
});

$(document).ready(function () {
  const slider = $("#testimonialSlider");
  const cards = $(".testimonial-card");
  const totalCards = cards.length;
  let currentIndex = 1; // Start with the second card

  // Initial setup
  updateSlider();

  $(".testimonial-prev-btn").click(() => slide("prev"));
  $(".testimonial-next-btn").click(() => slide("next"));

  $(document).keydown(function (e) {
    if (e.keyCode === 37) slide("prev");
    else if (e.keyCode === 39) slide("next");
  });

  cards.click(function () {
    const index = parseInt($(this).data("index"));
    if (index !== currentIndex) {
      currentIndex = index;
      updateSlider();
    }
  });

  function slide(direction) {
    if (direction === "next") {
      currentIndex = (currentIndex + 1) % totalCards;
    } else {
      currentIndex = (currentIndex - 1 + totalCards) % totalCards;
    }
    updateSlider();
  }

  function updateSlider() {
    const isMobile = window.innerWidth <= 991;
    cards.removeClass("testimonial-active");

    if (isMobile) {
      // Mobile view: show only the active card
      cards.hide();
      $(cards[currentIndex]).show().addClass("testimonial-active");
    } else {
      // Desktop view: show all cards with the active one centered
      cards.show();
      $(cards[currentIndex]).addClass("testimonial-active");

      // Calculate the container width and card width properly
      const containerWidth = $(".testimonial-slider-container").width();
      const cardWidth = $(cards[0]).outerWidth(true);

      // Center the active card
      const centerOffset = (containerWidth - cardWidth) / 2;
      const translateX = -(currentIndex * cardWidth - centerOffset);

      // Apply the transform
      slider.css("transform", `translateX(${translateX}px)`);
    }
  }

  // Make sure to update on resize to handle orientation changes
  $(window).resize(function () {
    updateSlider();
  });

  // Add touch swipe functionality for mobile
  let touchStartX = 0;
  let touchEndX = 0;

  $(".testimonial-slider-container").on("touchstart", function (e) {
    touchStartX = e.originalEvent.touches[0].clientX;
  });

  $(".testimonial-slider-container").on("touchend", function (e) {
    touchEndX = e.originalEvent.changedTouches[0].clientX;
    handleSwipe();
  });

  function handleSwipe() {
    const minSwipeDistance = 50;
    if (touchEndX < touchStartX - minSwipeDistance) {
      // Swipe left, go to next
      slide("next");
    } else if (touchEndX > touchStartX + minSwipeDistance) {
      // Swipe right, go to previous
      slide("prev");
    }
  }
});

$(document).ready(function () {
  // Pause animation on hover
  $(".banner-wrapper").hover(
    function () {
      // Mouse enter
      $(this).css("animation-play-state", "paused");
    },
    function () {
      // Mouse leave
      $(this).css("animation-play-state", "running");
    }
  );

  // Function to adjust animation speed based on screen width
  function adjustSpeed() {
    const screenWidth = $(window).width();
    const newDuration = Math.max(10, Math.min(30, screenWidth / 50));
    $(".banner-wrapper").css("animation-duration", newDuration + "s");
  }

  // Initial adjustment
  adjustSpeed();

  // Adjust on resize with debounce for better performance
  let resizeTimer;
  $(window).resize(function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      adjustSpeed();
    }, 250);
  });

  // Add additional jQuery effects
  $(".banner-item").each(function (index) {
    // Store original opacity to reset after hover
    const originalOpacity = $(this).css("opacity");

    // Add click effect
    $(this).click(function () {
      $(this)
        .animate(
          {
            opacity: 0.6,
          },
          100
        )
        .animate(
          {
            opacity: originalOpacity,
          },
          300
        );
    });
  });
});

$(document).ready(function () {
  const $track = $(".industries-track");
  const $cards = $(".industries-card");

  // Calculate total width of all original cards
  const totalWidth = $track.width() / 2; // Half are duplicates

  // Start animation
  startAnimation();

  function startAnimation() {
    // Reset any existing animation
    $track.css("animation", "none");
    $track[0].offsetHeight; // Trigger reflow

    // Calculate animation duration based on width and desired speed
    const animationDuration = totalWidth / 50; // Adjust the divisor to change speed

    // Start the animation
    $track.css("animation", `slideLeft ${animationDuration}s linear infinite`);
  }

  // Reset animation when window is resized
  $(window).resize(function () {
    startAnimation();
  });

  // Pause animation on hover
  $track.hover(
    function () {
      // Mouse enter
      $(this).css("animation-play-state", "paused");
    },
    function () {
      // Mouse leave
      $(this).css("animation-play-state", "running");
    }
  );
});

$(document).ready(function () {
  // Accordion behavior - only one item open at a time
  $(".faq-question").on("click", function (e) {
    e.preventDefault();

    const $this = $(this);
    const target = $this.data("bs-target");
    const $target = $(target);
    const isExpanded = $this.attr("aria-expanded") === "true";

    // Close all items first
    $(".collapse.show").collapse("hide");
    $(".faq-question").attr("aria-expanded", "false");
    $(".faq-icon").removeClass("fa-rotate-180");

    // If the clicked item wasn't already expanded, open it
    if (!isExpanded) {
      $target.collapse("show");
      $this.attr("aria-expanded", "true");
      $this.find(".faq-icon").addClass("fa-rotate-180");
    }
  });

  // Initialize: ensure all FAQs are closed at the beginning
  $(".collapse").collapse("hide");
  $(".faq-question").attr("aria-expanded", "false");

  // Fix for maintaining independent heights in the same row
  $(".row").css("align-items", "flex-start");

  // Add a flex container to fix issue with heights in the same row
  $(".faq-container .col-lg-6").each(function () {
    $(this).css({
      display: "flex",
      "flex-direction": "column",
    });
  });

  // Fix for Bootstrap's default event handling
  $(".collapse").on("show.bs.collapse hide.bs.collapse", function (e) {
    // Stop event propagation to prevent unwanted side effects
    e.stopPropagation();
  });
});

// Wait for the document to be ready
$(document).ready(function () {
  // Check if IntersectionObserver is supported
  if ("IntersectionObserver" in window) {
    // Create the IntersectionObserver instance
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          // If the pricing section is in the viewport
          if (entry.isIntersecting) {
            // Find all pricing cards within the section
            $(".pricing-card").each(function (index) {
              // Add the animate-in class with a slight delay for each card
              const $card = $(this);
              setTimeout(function () {
                $card.addClass("animate-in");
              }, index * 200); // 200ms delay between each card
            });

            // Stop observing once animation is triggered
            observer.unobserve(entry.target);
          }
        });
      },
      {
        // Trigger when 20% of the section is visible
        threshold: 0.2,
        // Start loading animation slightly before the section comes into view
        rootMargin: "0px 0px -100px 0px",
      }
    );

    // Start observing the pricing section
    observer.observe($(".pricing-section")[0]);
  }
  // Fallback for browsers that don't support IntersectionObserver
  else {
    // Simple scroll-based animation fallback
    $(window).on("scroll", function () {
      const $pricingSection = $(".pricing-section");
      if ($pricingSection.length) {
        const sectionTop = $pricingSection.offset().top;
        const windowHeight = $(window).height();
        const scrollTop = $(window).scrollTop();

        // If section is in viewport
        if (scrollTop + windowHeight > sectionTop + 100) {
          $(".pricing-card").each(function (index) {
            const $card = $(this);
            setTimeout(function () {
              $card.addClass("animate-in");
            }, index * 200);
          });

          // Remove scroll listener once triggered
          $(window).off("scroll");
        }
      }
    });
  }
});

$(document).ready(function () {
  // Create animations based on scroll position
  function handleServiceCardAnimations() {
    // Check if IntersectionObserver is supported
    if ("IntersectionObserver" in window) {
      // Create the IntersectionObserver instance
      const observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            // If the service section is in the viewport
            if (entry.isIntersecting) {
              // Set animation-play-state to running for all cards
              $(".service-card").css("animation-play-state", "running");

              // Stop observing once animation is triggered
              observer.unobserve(entry.target);
            }
          });
        },
        {
          // Trigger when 20% of the section is visible
          threshold: 0.2,
          // Start loading animation slightly before the section comes into view
          rootMargin: "0px 0px -100px 0px",
        }
      );

      // Start observing the service section
      observer.observe($(".service-section")[0]);
    }
    // Fallback for browsers that don't support IntersectionObserver
    else {
      // Simple scroll-based animation fallback
      $(window).on("scroll", function () {
        const $serviceSection = $(".service-section");
        if ($serviceSection.length) {
          const sectionTop = $serviceSection.offset().top;
          const windowHeight = $(window).height();
          const scrollTop = $(window).scrollTop();

          // If section is in viewport
          if (scrollTop + windowHeight > sectionTop + 100) {
            // Set animation-play-state to running for all cards
            $(".service-card").css("animation-play-state", "running");

            // Remove scroll listener once triggered
            $(window).off("scroll");
          }
        }
      });
    }
  }

  // Update CSS for service cards to initially pause animations
  $(".service-card").css("animation-play-state", "paused");

  // Initialize the animations
  handleServiceCardAnimations();
});

$(document).ready(function () {
  let currentIndex = 1; // Start with the second card active
  const totalItems = $(".gallery-testimonial-col").length;

  // Function to calculate position based on index and screen size
  function positionCards() {
    const isMobile = window.innerWidth < 768;
    const rowWidth = $(".gallery-testimonial-row").width();
    const cardWidth = $(".gallery-testimonial-col").width();

    // Adjust calculation for mobile
    let translateX = isMobile
      ? -(currentIndex * cardWidth)
      : -(currentIndex * cardWidth - rowWidth / 4);

    $(".gallery-testimonial-row").css(
      "transform",
      `translateX(${translateX}px)`
    );

    // Update active classes
    $(".gallery-testimonial-col").removeClass("active");
    $(`.gallery-testimonial-col[data-index="${currentIndex}"]`).addClass(
      "active"
    );

    // Update indicators
    $(".gallery-testimonial-indicator").removeClass("active");
    $(`.gallery-testimonial-indicator[data-index="${currentIndex}"]`).addClass(
      "active"
    );
  }

  // Initialize positions
  positionCards();

  // Handle window resize
  $(window).on("resize", function () {
    positionCards();
  });

  // Custom navigation buttons
  $(".gallery-testimonial-prev").on("click", function () {
    currentIndex = currentIndex > 0 ? currentIndex - 1 : totalItems - 1;
    positionCards();
  });

  $(".gallery-testimonial-next").on("click", function () {
    currentIndex = currentIndex < totalItems - 1 ? currentIndex + 1 : 0;
    positionCards();
  });

  // Custom indicators
  $(".gallery-testimonial-indicator").on("click", function () {
    currentIndex = parseInt($(this).data("index"));
    positionCards();
  });

  // Add swipe support for mobile
  let touchStartX = 0;
  let touchEndX = 0;

  $(".gallery-testimonial-carousel").on("touchstart", function (e) {
    touchStartX = e.originalEvent.touches[0].clientX;
  });

  $(".gallery-testimonial-carousel").on("touchend", function (e) {
    touchEndX = e.originalEvent.changedTouches[0].clientX;
    handleSwipe();
  });

  function handleSwipe() {
    if (touchEndX < touchStartX - 50) {
      // Swipe left
      $(".gallery-testimonial-next").click();
    }
    if (touchEndX > touchStartX + 50) {
      // Swipe right
      $(".gallery-testimonial-prev").click();
    }
  }
});

$(document).ready(function () {
  // Toggle filter menu
  $(".job-list-search-filter").click(function (e) {
    e.stopPropagation();
    $(".job-list-filter-menu").toggleClass("show");
  });

  // Close filter menu when clicking outside
  $(document).click(function (e) {
    if (
      !$(e.target).closest(".job-list-filter-menu, .job-list-search-filter")
        .length
    ) {
      $(".job-list-filter-menu").removeClass("show");
    }
  });

  // Search functionality
  $(".job-list-search-input").on("keyup", function () {
    applyFilters();
  });

  // Apply filters button click
  $(".job-list-filter-apply").click(function () {
    applyFilters();
    $(".job-list-filter-menu").removeClass("show");
  });

  // Clear all filters
  $(".job-list-filter-clear").click(function () {
    $(".job-list-filter-menu input[type='checkbox']").prop("checked", false);
    applyFilters();
  });

  // Checkbox change event
  $(".job-list-filter-option input[type='checkbox']").change(function () {
    // Don't apply filters immediately to avoid multiple refreshes
    // Filters will be applied when clicking the Apply button
  });

  // Function to apply both search and checkbox filters
  function applyFilters() {
    var searchValue = $(".job-list-search-input").val().toLowerCase();

    // Get selected job types
    var selectedJobTypes = [];
    $(
      "#filter-full-time:checked, #filter-part-time:checked, #filter-contract:checked, #filter-remote:checked"
    ).each(function () {
      selectedJobTypes.push($(this).val());
    });

    // Get selected locations
    var selectedLocations = [];
    $(
      "#filter-new-york:checked, #filter-san-francisco:checked, #filter-boston:checked, #filter-other:checked"
    ).each(function () {
      selectedLocations.push($(this).val());
    });

    // Filter the cards
    $(".job-list-card").each(function () {
      var card = $(this);
      var jobTitle = card.find(".job-list-title-text").text().toLowerCase();
      var jobLocation = card.find(".job-list-location").text().toLowerCase();
      var jobDescription = card
        .find(".job-list-description")
        .text()
        .toLowerCase();
      var jobType = card.attr("data-job-type");
      var location = card.attr("data-location");

      // Search text filter
      var matchesSearch =
        searchValue === "" ||
        jobTitle.indexOf(searchValue) > -1 ||
        jobLocation.indexOf(searchValue) > -1 ||
        jobDescription.indexOf(searchValue) > -1;

      // Job type filter
      var matchesJobType =
        selectedJobTypes.length === 0 || selectedJobTypes.includes(jobType);

      // Location filter
      var matchesLocation =
        selectedLocations.length === 0 || selectedLocations.includes(location);

      // Show/hide based on all filters
      if (matchesSearch && matchesJobType && matchesLocation) {
        card.closest(".col-lg-4").show();
      } else {
        card.closest(".col-lg-4").hide();
      }
    });

    // Display a message if no results
    if ($(".job-list-card:visible").length === 0) {
      if ($(".no-results-message").length === 0) {
        $(".job-list-container").append(
          '<div class="col-12 no-results-message text-center py-4"><p>No jobs match your search criteria. Please try different filters.</p></div>'
        );
      }
    } else {
      $(".no-results-message").remove();
    }
  }
});
$(document).ready(function () {
  // Toggle policy content on arrow click
  $(".privacy-policy-toggle").click(function () {
    const contentDiv = $(this)
      .closest(".privacy-policy-header")
      .next(".privacy-policy-content");
    contentDiv.slideToggle(300);

    const icon = $(this).find("i");
    if (icon.hasClass("fa-chevron-right")) {
      icon.removeClass("fa-chevron-right").addClass("fa-chevron-down");
    } else {
      icon.removeClass("fa-chevron-down").addClass("fa-chevron-right");
    }
  });

  // Initially hide all content except the first one
  $(".privacy-policy-content").hide();
  $(".privacy-policy:first-child .privacy-policy-content").show();
  $(".privacy-policy:first-child .privacy-policy-toggle i")
    .removeClass("fa-chevron-right")
    .addClass("fa-chevron-down");

  // Smooth scroll to sections when clicking table of contents
  $(".privacy-toc-item a").click(function (e) {
    e.preventDefault();

    const targetId = $(this).attr("href");
    const targetOffset = $(targetId).offset().top - 50;

    $("html, body").animate(
      {
        scrollTop: targetOffset,
      },
      800
    );

    // Show content of clicked section
    $(targetId).find(".privacy-policy-content").slideDown(300);
    $(targetId)
      .find(".privacy-policy-toggle i")
      .removeClass("fa-chevron-right")
      .addClass("fa-chevron-down");
  });
});

$(document).ready(function () {
  // Toggle policy content on arrow click
  $(".term-and-condition-policy-toggle").click(function () {
    const contentDiv = $(this)
      .closest(".term-and-condition-policy-header")
      .next(".term-and-condition-policy-content");
    contentDiv.slideToggle(300);

    const icon = $(this).find("i");
    if (icon.hasClass("fa-chevron-right")) {
      icon.removeClass("fa-chevron-right").addClass("fa-chevron-down");
    } else {
      icon.removeClass("fa-chevron-down").addClass("fa-chevron-right");
    }
  });

  // Initially hide all content except the first one
  $(".term-and-condition-policy-content").hide();
  $(
    ".term-and-condition-policy:first-child .term-and-condition-policy-content"
  ).show();
  $(
    ".term-and-condition-policy:first-child .term-and-condition-policy-toggle i"
  )
    .removeClass("fa-chevron-right")
    .addClass("fa-chevron-down");

  // Smooth scroll to sections when clicking table of contents
  $(".term-and-condition-toc-item a").click(function (e) {
    e.preventDefault();

    const targetId = $(this).attr("href");
    const targetOffset = $(targetId).offset().top - 50;

    $("html, body").animate(
      {
        scrollTop: targetOffset,
      },
      800
    );

    // Show content of clicked section
    $(targetId).find(".term-and-condition-policy-content").slideDown(300);
    $(targetId)
      .find(".term-and-condition-policy-toggle i")
      .removeClass("fa-chevron-right")
      .addClass("fa-chevron-down");
  });
});
