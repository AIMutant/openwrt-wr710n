'use strict';
'require view';
'require ui';

/* TravelWrt Lite: the start page of the TL-WR710N image. Only links to LuCI's own pages, no
   requests to the router besides the menu LuCI loads anyway: the router has 32 MB of RAM. */

const TILES = [
	[ 'Wi-Fi uplink', 'Find a network and connect (Travelmate)', 'admin/services/travelmate' ],
	[ 'My Wi-Fi', 'Name, password, on and off', 'admin/network/wireless' ],
	[ 'VPN', 'Add or change a WireGuard interface', 'admin/network/network' ],
	[ 'VPN status', 'Peers, last handshake, traffic', 'admin/status/wireguard' ],
	[ 'Devices', 'Connected devices and the uplink', 'admin/status/overview' ],
	[ 'Password', 'Router password and SSH', 'admin/system/admin' ],
	[ 'Backup and update', 'Save the settings, flash an image', 'admin/system/flash' ],
	[ 'Restart', 'Restart the router', 'admin/system/reboot' ]
];

return view.extend({
	load() { return ui.menu.load(); },

	/* a page this image has and this user may open */
	has(tree, path) {
		return path.split('/').reduce((n, p) => {
			const c = n && n.children && n.children[p];
			return c && c.satisfied !== false ? c : null;
		}, tree) != null;
	},

	render(tree) {
		return E([], [
			E('h2', {}, [ 'TravelWrt Lite' ]),
			E('div', { 'style': 'display:grid;grid-template-columns:repeat(auto-fill,minmax(14em,1fr));gap:1em' },
				TILES.filter(t => this.has(tree, t[2])).map(t => E('a', {
					'href': L.url(t[2]),
					'style': 'display:block;padding:1em;border:1px solid rgba(128,128,128,.4);border-radius:6px;text-decoration:none'
				}, [ E('strong', { 'style': 'display:block;font-size:120%' }, [ t[0] ]), E('span', {}, [ t[1] ]) ])))
		]);
	},

	handleSaveApply: null,
	handleSave: null,
	handleReset: null
});
