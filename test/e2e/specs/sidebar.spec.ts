import { TestId } from '@webapp/utils/testId'
import { expect, test } from '../fixtures'
import { Urls } from '../helpers/urls'

test.describe('Sidebar', () => {
  test('expands and collapses, keeping the preference after a reload', async ({ page, sampleSurvey: _ }) => {
    await page.goto(Urls.home)
    const toggleBtn = page.getByTestId(TestId.sidebar.toggleBtn)
    const nav = page.getByRole('navigation', { name: 'Main navigation' })

    // collapsed: icons only, labels as accessible names
    await expect(toggleBtn).toHaveAttribute('aria-expanded', 'false')
    await expect(toggleBtn).toHaveAccessibleName('Expand menu')
    await expect(nav.getByRole('button', { name: 'Survey', exact: true })).toHaveAttribute('aria-haspopup', 'menu')
    await expect(nav.getByRole('link', { name: 'Categories' })).toHaveCount(0)

    // expanded: sections with the links to the child modules
    await toggleBtn.click()
    await expect(toggleBtn).toHaveAttribute('aria-expanded', 'true')
    await expect(toggleBtn).toHaveAccessibleName('Collapse menu')
    await expect(nav.getByRole('link', { name: 'Categories' })).toBeVisible()

    await page.reload()
    await expect(page.getByTestId(TestId.sidebar.toggleBtn)).toHaveAttribute('aria-expanded', 'true')

    await page.getByTestId(TestId.sidebar.toggleBtn).click()
    await expect(nav.getByRole('link', { name: 'Categories' })).toHaveCount(0)
  })

  test('opens the child modules of a collapsed module with the keyboard', async ({ page, sampleSurvey: _ }) => {
    await page.goto(Urls.home)
    // the survey landing page is loaded: no more re-renders moving the focus
    await expect(page.getByRole('button', { name: 'Open dashboard' })).toBeVisible()
    const designerBtn = page.getByRole('navigation', { name: 'Main navigation' }).getByRole('button', {
      name: 'Survey',
      exact: true,
    })

    await designerBtn.focus()
    await page.keyboard.press('Enter')
    const menu = page.getByRole('menu', { name: 'Survey', exact: true })
    await expect(menu).toBeVisible()
    await expect(designerBtn).toHaveAttribute('aria-expanded', 'true')
    await expect(menu.getByRole('menuitem').first()).toBeFocused()

    // Escape closes the menu and moves the focus back to the module
    await page.keyboard.press('Escape')
    await expect(menu).toHaveCount(0)
    await expect(designerBtn).toBeFocused()

    // a child module is reached from the menu, which then closes
    await page.keyboard.press('Enter')
    await menu.getByRole('menuitem', { name: 'Categories' }).click()
    await expect(page).toHaveURL(/\/designer\/categories\/$/)
    await expect(menu).toHaveCount(0)
  })
})
