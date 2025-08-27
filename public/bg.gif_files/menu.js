document.addEventListener('DOMContentLoaded', function() {
  const menus = document.querySelectorAll('.menu-block')
  const closeButtons = document.querySelectorAll('nav .close-button')
  const main = document.querySelector('main')
  let timeoutInactivity
  let timeoutScroll

  menus.forEach((menu) => {
    menuButton = menu.querySelector('.menu-title')
    menuButton.addEventListener('click', () => {
      if (menu.classList.contains('menu-closed')) {
        menuOpen(menu)
      }
    })
    menu.addEventListener('mouseenter', () => {
      collapseRemove()
    })

    // Calculate block height for .menu-title and .container
    const menuTitle = menu.querySelector('.menu-title')
    const blockHeight = menuTitle.clientHeight
    const container = menu.querySelector('.container')
    menuTitle.style.height = `${blockHeight}px`
    container.style.maxHeight = `${blockHeight}px`

    // Calculate block height for menu-block and apply to block (helps with max-h transition)
    const menuHeight = menu.clientHeight
    menu.style.maxHeight = `${menuHeight}px`
    menu.style.minHeight = `${menuHeight}px`
  })

  closeButtons.forEach((button) => {
    button.addEventListener('click', (event) => {
      event.stopPropagation()
      menuClose(button)
    })
  })

  window.addEventListener('scroll', collapseScroll)

  // Close all menus when clicking on main element
  main.addEventListener('click', () => {
    menus.forEach((menu) => {
      if(menu.classList.contains('menu-open')) {
        menuClose(menu)
      }
    })

    // Add a slight delay to ensure all menus are closed
    setTimeout(collapseAdd, 3000)
  })

  // Set Collapse Timer
  setTimeout(collapseInactivity, 3000)

  function classes(e, state) {
    const content = e.querySelector('.content-wrapper')
    const container = e.querySelector('.container')
    const button = e.querySelector('.menu-title')

    if(state == 'close') {
      e.classList.add('menu-closed')
      e.classList.remove('menu-open')
      e.classList.remove('overflowing')
      content.classList.remove("open")
      button.setAttribute('aria-expanded', 'false')
    } else {
      e.classList.add('menu-open')
      e.classList.remove('menu-closed')
      content.classList.add('open')
      container.style.maxHeight = '100%'
      button.setAttribute('aria-expanded', 'true')
    }
  }

  function menuOpen(e) {
    const content = e.querySelector('.content-wrapper')
    const container = e.querySelector('.container')

    // Open this menu
    classes(e, 'open')

    // Close open menus
    menus.forEach((menu) => {
      if(menu !== e) {
        classes(menu, 'close')
      }
    })

    // Menu scroll calculations
    setTimeout(() => {
      // function to handle scroll to bottom of content
      content.addEventListener('scroll', function() {
        if (content.scrollHeight - content.scrollTop <= content.clientHeight + 10) {
          e.dataset.reachedBottom = true;
        } else {
          e.dataset.reachedBottom = false;
        }
      })

      // Menu has overflow with a delay of 500ms
      if(content.offsetHeight < content.scrollHeight || content.offsetWidth < content.scrollWidth) {
        e.classList.add('overflowing')
      }

      // Make menu container style reflect its actual height (helps with max-h transition)
      const blockHeight = container.clientHeight
      container.style.maxHeight = `${blockHeight}px`
    }, 500)
  }

  function menuClose(e) {
    const menu = e.closest('.menu-block')
    classes(menu, 'close')
    setTimeout(collapseInactivity, 3000)
  }

  function collapseInactivity() {
    const openMenus = Array.from(menus).some(menu => menu.classList.contains('menu-open'))
    if(!openMenus) {
      clearTimeout(timeoutInactivity)
      timeoutInactivity = setTimeout(collapseAdd, 0)
    }
  }

  function collapseScroll() {
    clearTimeout(timeoutScroll)
    const closedMenus = Array.from(menus).every(menu => menu.classList.contains('menu-closed'))
    if(closedMenus) {
      collapseAdd()
    }
  }

  function collapseAdd() {
    menus.forEach((menu) => {
      menu.classList.add('block-collapsed')
    })
  }

  function collapseRemove() {
    menus.forEach((menu) => {
      menu.classList.remove('block-collapsed')
      menu.classList.add('block-expanding')
      timeoutScroll = setTimeout(() => {
        menu.classList.remove('block-expanding');
      }, 200)
    })
  }

  document.addEventListener('keydown', (e) => {
    if ((e.keyCode || e.which) === 27) {
      // Close open menus
      menus.forEach((menu) => {
        if(menu !== e) {
          classes(menu, 'close')
        }
      })
    }
  })

})
