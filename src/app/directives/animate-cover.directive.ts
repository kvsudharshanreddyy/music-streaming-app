import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
    selector: '[appAnimateCover]',
    standalone: true
})
export class AnimateCoverDirective {

    constructor(private el: ElementRef, private renderer: Renderer2) { }

    @HostListener('mouseenter') onMouseEnter() {
        this.renderer.setStyle(this.el.nativeElement, 'transform', 'scale(1.1) rotate(3deg)');
        this.renderer.setStyle(this.el.nativeElement, 'transition', 'transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)');
        this.renderer.setStyle(this.el.nativeElement, 'box-shadow', '0 20px 40px rgba(0,0,0,0.5)');
    }

    @HostListener('mouseleave') onMouseLeave() {
        this.renderer.setStyle(this.el.nativeElement, 'transform', 'scale(1) rotate(0deg)');
        this.renderer.setStyle(this.el.nativeElement, 'box-shadow', 'none');
    }
}
