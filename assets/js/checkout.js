/* Classic checkout: recalculate totals when the customer changes the deposit option. */
jQuery( function ( $ ) {
	var pending = null;

	$( document.body ).on( 'change', 'input[name="casapay_deposit_mode"]', function () {
		pending = this.value;
		$( document.body ).trigger( 'update_checkout' );
	} );

	// Once WooCommerce has the new totals, tell other scripts (e.g. a booking summary) to refresh.
	$( document.body ).on( 'updated_checkout', function () {
		if ( null === pending ) {
			return;
		}
		var mode = pending;
		pending = null;
		document.body.dispatchEvent( new CustomEvent( 'casapay:deposit-mode-changed', { detail: { mode: mode } } ) );
	} );
} );
