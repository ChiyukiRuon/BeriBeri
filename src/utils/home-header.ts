export function prepareHomeHeader(header: HTMLElement) {
    header.querySelectorAll<HTMLElement>(':scope > :not(.bili-header__bar)').forEach((section) => {
        section.style.display = 'none'
    })

    const bar = header.querySelector(':scope > .bili-header__bar')
    bar?.classList.add('slide-down')

    // Without the banner, the new header needs its scrolled state on both the wrapper and menu sections.
    if (bar?.classList.contains('bili-header__menu')) {
        header.classList.add('bili-header--slide-down')
        bar.querySelectorAll(':scope > :is(.left-entry, .center-search-container, .right-entry)').forEach((section) => {
            section.classList.add('white-bg-bar')
        })
    }
}
