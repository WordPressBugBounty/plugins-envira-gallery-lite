<?php

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}

$envira_locked_tabs = isset( $data['locked_tabs'] ) && is_array( $data['locked_tabs'] ) ? $data['locked_tabs'] : [];
$envira_common      = Envira_Gallery_Common_Admin::get_instance();

?>
<!-- Tabs -->
<ul id="envira-tabs-nav" class="envira-tabs-nav" data-container="#envira-tabs" data-update-hashbang="1">
	<?php
	$i = 0;
	foreach ( $data['tabs'] as $id => $title ) {
		$class = ( 0 === $i ? ' envira-active' : '' );

		if ( isset( $envira_locked_tabs[ $id ] ) ) {
			$envira_locked = $envira_locked_tabs[ $id ];
			$envira_medium = 'adminpage' . str_replace( '_', '', $id );
			?>
			<li class="envira-<?php echo esc_attr( $id ); ?> envira-tab-locked">
				<a href="<?php echo esc_url( $envira_common->get_upgrade_link( 'https://enviragallery.com/lite', $envira_medium, 'upgradetopro' ) ); ?>"
					class="envira-tab-locked-link"
					target="_blank"
					rel="noopener noreferrer"
					aria-haspopup="dialog"
					title="<?php echo esc_attr( $title ); ?>"
					data-envira-locked-heading="<?php /* translators: %s: Pro feature name, e.g. "Gallery Videos". */ echo esc_attr( sprintf( __( '%s is a Pro Feature', 'envira-gallery-lite' ), $envira_locked['feature'] ) ); ?>"
					data-envira-locked-description="<?php echo esc_attr( $envira_locked['description'] ); ?>">
					<?php echo esc_html( $title ); ?>
				</a>
			</li>
			<?php
			++$i;
			continue;
		}
		?>
		<li class="envira-<?php echo esc_attr( $id ); ?>">
			<a href="#envira-tab-<?php echo esc_attr( $id ); ?>" title="<?php echo esc_attr( $title ); ?>"<?php echo ( ! empty( esc_attr( $class ) ) ? ' class="' . esc_attr( $class ) . '"' : '' ); ?>>
				<?php echo esc_html( $title ); ?>
			</a>
		</li>
		<?php

		++$i;
	}
	?>
</ul>

<!-- Settings -->
<div id="envira-tabs" data-navigation="#envira-tabs-nav">
	<?php
	$i = 0;
	foreach ( $data['tabs'] as $id => $title ) {
		// Locked tabs have no panel; their nav item opens the upgrade modal below.
		if ( isset( $envira_locked_tabs[ $id ] ) ) {
			++$i;
			continue;
		}

		$class = ( 0 === $i ? 'envira-active' : '' );
		?>
		<div id="envira-tab-<?php echo esc_attr( $id ); ?>" class="envira-tab envira-clear <?php echo esc_attr( $class ); ?>">
			<?php do_action( 'envira_gallery_tab_' . $id, $data['post'] ); ?>

		</div>
		<?php
		++$i;
	}
	?>
</div>

<div class="clear"></div>

<?php if ( ! empty( $envira_locked_tabs ) ) : ?>
<!-- Envira Locked Tab Upsell Modal: same markup and styles as the AI Image Assistant upsell modal. -->
<div id="envira-locked-tab-modal" class="envira-ia-upsell-overlay envira-locked-tab-modal" hidden>
	<div class="envira-ia-upsell-card" tabindex="-1" role="dialog" aria-modal="true" aria-labelledby="envira-locked-tab-modal-title" aria-describedby="envira-locked-tab-modal-description">
		<button type="button" class="envira-ia-upsell-close" data-envira-locked-close aria-label="<?php esc_attr_e( 'Close', 'envira-gallery-lite' ); ?>">&times;</button>

		<div class="envira-ia-upsell-body">
			<span class="envira-ia-upsell-lock">
				<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5A4.5 4.5 0 0 0 7.5 6v3H6.75A1.75 1.75 0 0 0 5 10.75v9.5C5 21.216 5.784 22 6.75 22h10.5A1.75 1.75 0 0 0 19 20.25v-9.5A1.75 1.75 0 0 0 17.25 9H16.5V6A4.5 4.5 0 0 0 12 1.5zM9.5 6a2.5 2.5 0 0 1 5 0v3h-5V6z"/></svg>
			</span>
			<h2 id="envira-locked-tab-modal-title" class="envira-ia-upsell-title"></h2>
			<p id="envira-locked-tab-modal-description" class="envira-ia-upsell-desc"></p>
		</div>

		<div class="envira-ia-upsell-cta">
			<span class="envira-ia-upsell-arrow" aria-hidden="true"></span>
			<a href="#" class="envira-ia-upsell-cta-btn envira-locked-tab-modal-cta" target="_blank" rel="noopener noreferrer"><?php esc_html_e( 'Upgrade to Pro', 'envira-gallery-lite' ); ?> <span class="envira-ia-upsell-cta-arrow" aria-hidden="true">&rarr;</span></a>
			<div class="envira-ia-upsell-discount">
				<span class="envira-ia-upsell-badge">%</span>
				<p class="envira-ia-upsell-discount-text">
					<?php
					echo wp_kses(
						sprintf(
							/* translators: 1: plugin edition ("Lite"), 2: opening strong tag, 3: closing strong tag. */
							__( 'Envira Gallery %1$s users %2$sget 50%% off%3$s the regular price, automatically applied at checkout.', 'envira-gallery-lite' ),
							'Lite',
							'<strong>',
							'</strong>'
						),
						[ 'strong' => [] ]
					);
					?>
				</p>
			</div>
		</div>
	</div>
</div>
<?php endif; ?>
