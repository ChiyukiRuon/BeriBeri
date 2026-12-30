import { expect, it } from 'vitest'

import { prepareHomeHeader } from '../utils/home-header'

it('uses the scrolled menu colors when the homepage banner is removed', () => {
    const header = document.createElement('div')
    header.className = 'bili-header bili-header--large'
    header.innerHTML = `
        <div class="bili-header__bar bili-header__menu">
            <div class="left-entry"><a></a></div>
            <div class="center-search-container"></div>
            <div class="right-entry"></div>
        </div>
        <div class="bili-header__banner"></div>
        <div class="bili-header__channel"></div>
    `

    prepareHomeHeader(header)

    expect(header.classList.contains('bili-header--slide-down')).toBe(true)
    expect(header.querySelectorAll('.bili-header__bar > .white-bg-bar')).toHaveLength(3)
    expect(header.querySelector<HTMLElement>('.bili-header__bar')!.style.display).toBe('')
    expect(header.querySelector<HTMLElement>('.bili-header__banner')!.style.display).toBe('none')
    expect(header.querySelector<HTMLElement>('.bili-header__channel')!.style.display).toBe('none')
})

it('keeps the legacy slide-down style on older headers', () => {
    const header = document.createElement('div')
    header.innerHTML = '<div class="bili-header__bar"><div class="left-entry"></div></div>'

    prepareHomeHeader(header)

    expect(header.querySelector('.bili-header__bar.slide-down')).not.toBeNull()
    expect(header.querySelector('.white-bg-bar')).toBeNull()
})
