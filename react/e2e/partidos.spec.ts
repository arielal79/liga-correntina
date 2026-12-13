import { expect, test } from '@playwright/test'

test('HU-1: como hincha, veo cada partido en una tarjeta con su resultado y quién ganó', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByRole('article')).toHaveCount(12)
  const jugado = page.getByRole('article', { name: 'Camba Cuá FC vs River Plate' })
  await expect(jugado).toContainText('2 - 1')
  await expect(jugado).toContainText('Ganó Camba Cuá FC')
  const pendiente = page.getByRole('article', { name: 'Camba Cuá FC vs Deportivo Mandiyú' })
  await expect(pendiente).toContainText('Por jugar')
})
