import tippy from 'tippy.js';
import 'tippy.js/dist/tippy.css';
import 'tippy.js/animations/scale.css';

// Tippy подсказки
try {
    if (typeof tippy === 'function') {

        tippy.setDefaultProps({
            onMount(instance) {
                if (instance.props.alignment) {
                    const box = instance.popper.querySelector('.tippy-box');
                    box.style.textAlign = instance.props.alignment;
                }
            }
        });

        tippy('#tippy-preorder', {
            content: 'Возможен предзаказ, <br> читать <a href="#" class="tippy-link">подробнее</a>',
            interactive: true,
            allowHTML: true,
            animation: 'scale',
            theme: 'dark',
        });

        tippy('#tippy-inst', {
            content: 'Instagram (запрещён в России) <br> принадлежит Meta)',
            interactive: true,
            allowHTML: true,
            animation: 'scale',
            theme: 'accent',
            alignment: 'center'
        });
    }
} catch (err) {
    console.warn('Tippy init failed', err);
}