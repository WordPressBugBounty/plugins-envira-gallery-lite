/**
 * Handles:
 * - Inline Video Help
 *
 * @since 1.5.0
 */

// Setup vars
var envira_video_link = 'p.envira-intro a.envira-video',
	envira_close_video_link = 'a.envira-video-close';

jQuery(document).ready(function ($) {
	/**
	 * Display Video Inline on Video Link Click
	 */
	$(document).on('click', envira_video_link, function (e) {
		// Prevent default action
		e.preventDefault();

		// Get the video URL
		var envira_video_url = $(this).attr('href');

		// Check if the video has the autoplay parameter included
		// If not, add it now - this will play the video when it's inserted to the iframe.
		if (envira_video_url.search('autoplay=1') == -1) {
			if (envira_video_url.search('rel=') == -1) {
				envira_video_url += '?rel=0&autoplay=1';
			} else {
				envira_video_url += '&autoplay=1';
			}
		}

		// Destroy any other instances of Envira Video iframes
		$('div.envira-video-help').remove();

		// Get the intro paragraph
		var envira_video_paragraph = $(this).closest('p.envira-intro');

		// Load the video below the intro paragraph on the current tab
		$(envira_video_paragraph).append(
			'<div class="envira-video-help"><iframe src="' +
				envira_video_url +
				'" /><a href="#" class="envira-video-close dashicons dashicons-no"></a></div>'
		);
	});

	/**
	 * Destroy Video when closed
	 */
	$(document).on('click', envira_close_video_link, function (e) {
		e.preventDefault();

		$(this).closest('.envira-video-help').remove();
	});
});

/**
 * Display upsell section on gallery layout selection.
 */
jQuery(document).ready(function ($) {
	var $thumbnails = $('.thumbnails li .upgrade-to-pro');
	var $upsellPrompt = $('#upsell-prompt');
	var $thumbnailsContainer = $('.thumbnails');
	var $closeButton = $('#close-upsell');

	$thumbnails.on('click', function () {
		$upsellPrompt.show();
		$thumbnailsContainer.addClass('no-click');
	});

	$closeButton.on('click', function () {
		$upsellPrompt.hide();
		$thumbnailsContainer.removeClass('no-click');
	});
});

/**
 * Display envira ai upsell modal.
 */
jQuery(document).ready(function ($) {
	var $btnUpsell = $('.envira-tab .button-envira-ai-tab.upsell');
	var $upsellModalAI = $('#envira-ai-upsell-modal');
	var $closeButton = $('#close-envira-ai-upsell');

	$btnUpsell.on('click', function () {
		$upsellModalAI.show();
	});

	$closeButton.on('click', function () {
		$upsellModalAI.hide();
	});
});

/**
 * Display envira dribbble  upsell modal.
 */
jQuery(document).ready(function ($) {
	var $btnUpsell = $('.envira-tab .link-envira-dribbble-tab.upsell');
	var $upsellModalAI = $('#envira-dribbble-upsell-modal');
	var $closeButton = $('#close-envira-dribbble-upsell-modal');

	$btnUpsell.on('click', function () {
		$upsellModalAI.show();
	});

	$closeButton.on('click', function () {
		$upsellModalAI.hide();
	});
});

/**
 * Display envira instagram  upsell modal.
 */
jQuery(document).ready(function ($) {
	var $btnUpsell = $('.envira-tab .link-envira-instagram-tab.upsell');
	var $upsellModalAI = $('#envira-instagram-upsell-modal');
	var $closeButton = $('#close-envira-instagram-upsell-modal');

	$btnUpsell.on('click', function () {
		$upsellModalAI.show();
	});

	$closeButton.on('click', function () {
		$upsellModalAI.hide();
	});
});

/**
 * Display envira tiktok  upsell modal.
 */
jQuery(document).ready(function ($) {
	var $btnUpsell = $('.envira-tab .link-envira-tiktok-tab.upsell');
	var $upsellModalAI = $('#envira-tiktok-upsell-modal');
	var $closeButton = $('#close-envira-tiktok-upsell-modal');

	$btnUpsell.on('click', function () {
		$upsellModalAI.show();
	});

	$closeButton.on('click', function () {
		$upsellModalAI.hide();
	});
});

/**
 * Display envira google photos upsell modal.
 */
jQuery(document).ready(function ($) {
	var $btnUpsell = $('.envira-tab .link-envira-google-photos-tab.upsell');
	var $upsellModalGooglePhotos = $('#envira-google-photos-upsell-modal');
	var $closeButton = $('#close-envira-google-photos-upsell-modal');

	$btnUpsell.on('click', function () {
		$upsellModalGooglePhotos.show();
	});

	$closeButton.on('click', function () {
		$upsellModalGooglePhotos.hide();
	});
});

/**
 * Locked (Pro-only) settings tabs: open the shared upgrade modal instead of a tab.
 *
 * Bound in the capture phase so it runs before the jQuery tab handler in tabs.js,
 * which would otherwise switch to a tab panel that does not exist. Without JS the
 * link opens the upgrade page in a new tab.
 */
jQuery(document).ready(function ($) {
	var $modal = $('#envira-locked-tab-modal');

	if (!$modal.length) {
		return;
	}

	// Move it out of the metabox so the postbox h2/p rules do not restyle it; the AI Image
	// Assistant upsell modal is appended to <body> too, and both share its stylesheet.
	$modal.appendTo(document.body);

	var $title = $('#envira-locked-tab-modal-title'),
		$description = $('#envira-locked-tab-modal-description'),
		$cta = $modal.find('.envira-locked-tab-modal-cta'),
		$card = $modal.find('.envira-ia-upsell-card'),
		lastTrigger = null;

	function closeModal() {
		if ($modal.prop('hidden')) {
			return;
		}

		$modal.prop('hidden', true);

		if (lastTrigger) {
			lastTrigger.focus();
			lastTrigger = null;
		}
	}

	function openModal(link) {
		var $link = $(link);

		$title.text($link.data('envira-locked-heading') || '');
		$description.text($link.data('envira-locked-description') || '');
		$cta.attr('href', link.href);

		lastTrigger = link;
		$modal.prop('hidden', false);
		$card.trigger('focus');
	}

	document.addEventListener(
		'click',
		function (e) {
			var link =
				e.target && e.target.closest
					? e.target.closest('#envira-tabs-nav a.envira-tab-locked-link')
					: null;

			if (!link) {
				return;
			}

			e.preventDefault();
			e.stopPropagation();
			openModal(link);
		},
		true
	);

	$modal.on('click', '[data-envira-locked-close]', function (e) {
		e.preventDefault();
		closeModal();
	});

	// Clicking the backdrop (the overlay itself, not the card) closes it, as in the AI upsell modal.
	$modal.on('click', function (e) {
		if (e.target === $modal[0]) {
			closeModal();
		}
	});

	$(document).on('keydown', function (e) {
		if ('Escape' === e.key) {
			closeModal();
		}
	});
});
