import { NextResponse } from 'next/server'

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url)
    const handle = searchParams.get('handle') || process.env.NEXT_PUBLIC_CF_HANDLE

    if (!handle) {
      return NextResponse.json({ error: 'Handle is required' }, { status: 400 })
    }

    // Fetch user info
    const userInfoResponse = await fetch(
      `https://codeforces.com/api/user.info?handles=${handle}`
    )
    const userInfoData = await userInfoResponse.json()

    if (userInfoData.status !== 'OK') {
      throw new Error('Failed to fetch user info')
    }

    // Fetch submissions
    const submissionsResponse = await fetch(
      `https://codeforces.com/api/user.status?handle=${handle}&from=1&count=10000`
    )
    const submissionsData = await submissionsResponse.json()

    let solvedCount = 0
    if (submissionsData.status === 'OK') {
      const acceptedProblems = new Set()
      submissionsData.result.forEach((submission) => {
        if (submission.verdict === 'OK') {
          acceptedProblems.add(`${submission.problem.contestId}-${submission.problem.index}`)
        }
      })
      solvedCount = acceptedProblems.size
    }

    return NextResponse.json(
      {
        success: true,
        data: {
          ...userInfoData.result[0],
          solvedCount,
        },
      },
      {
        status: 200,
        headers: {
          'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=7200',
        },
      }
    )
  } catch (error) {
    console.error('Codeforces API error:', error)
    return NextResponse.json({ error: 'Failed to fetch Codeforces data' }, { status: 500 })
  }
}