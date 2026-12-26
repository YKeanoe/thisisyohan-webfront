import type { NextApiRequest, NextApiResponse } from 'next'

const query = `
  query ($login: String!) {
    user(login: $login) {
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays { date contributionCount color }
          }
        }
      }
    }
  }
`

export default async function handler(
  _req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const response = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query,
        variables: { login: process.env.GITHUB_LOGIN },
      }),
    })

    const json = await response.json()

    if (!response.ok || json.errors) {
      console.error('GitHub API error', json)
      return res.status(502).json({ message: 'GitHub request failed' })
    }

    res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate')
    return res.status(200).json(json)
  } catch (err) {
    console.error('GitHub request error', err)
    return res.status(502).json({ message: 'GitHub request failed' })
  }
}
