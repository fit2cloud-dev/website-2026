/* DataEase 官网 - 顶栏「飞致云旗下开源产品」下拉（mega nav）
 *
 * 从原 js/mega.js 中提取，只保留该下拉所需的逻辑。
 * 原 mega.js 实际是 jQuery 副本 + Turbolinks + HashiMegaNav + HashiSidebar
 * + 动画初始化 + inner-quicknav 的打包，其中仅 HashiMegaNav 与
 * 「点击外部关闭」为站点实际所需，其余均无引用（且 Turbolinks 体积 430KB）。
 */
(function ($) {
    'use strict';

    function megaNav() {
        var $body = $('#mega-nav-body-ct');
        var $ctrl = $('#mega-nav-ctrl');
        var $nav = $ctrl.parent();

        if (!$body.length || !$ctrl.length) {
            return;
        }

        function setOpen(open) {
            $body.stop(true, true);
            if (open) {
                $body.slideDown('fast');
            } else {
                $body.slideUp('fast');
            }
            $nav.toggleClass('open', open);
            $ctrl.attr('aria-expanded', String(open));
        }

        $ctrl.attr({ 'aria-controls': $body.attr('id'), 'aria-expanded': 'false' });
        $ctrl.off('click.megaNav').on('click.megaNav', function (e) {
            e.preventDefault();
            setOpen(!$nav.hasClass('open'));
        });

        $(document).off('click.megaNav').on('click.megaNav', function (event) {
            if ($nav.hasClass('open') && !$nav[0].contains(event.target)) {
                setOpen(false);
            }
        });
    }

    $(megaNav);
})(jQuery);
