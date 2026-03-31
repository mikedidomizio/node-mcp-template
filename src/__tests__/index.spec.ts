import { describe, expect, it } from 'vitest'

import { addTwoNumbers } from '../index'

describe('addTwoNumbers', () => {
  it('returns the sum as text content for integers', () => {
    expect(addTwoNumbers({ a: 2, b: 3 })).resolves.toEqual({
      content: [
        {
          type: 'text',
          text: '5',
        },
      ],
    })
  })

  it('supports negative and decimal numbers', () => {
    expect(addTwoNumbers({ a: -1.5, b: 2 })).resolves.toEqual({
      content: [
        {
          type: 'text',
          text: '0.5',
        },
      ],
    })
  })
})
