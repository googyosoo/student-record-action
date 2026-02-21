import { NextResponse } from 'next/server';

/**
 * AI 학생 행동 기록을 GAS로 전달하는 API 엔드포인트
 */
export async function POST(request: Request) {
  try {
    const { text } = await request.json();

    if (!text) {
      return NextResponse.json({ status: 'error', message: '입력된 텍스트가 없습니다.' }, { status: 400 });
    }

    const gasUrl = process.env.GAS_URL;
    const authKey = process.env.AUTH_KEY;

    if (!gasUrl || !authKey) {
      return NextResponse.json({ status: 'error', message: '서버 환경 변수가 설정되지 않았습니다.' }, { status: 500 });
    }

    // GAS로 요청 전달
    const response = await fetch(gasUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ text, authKey }),
    });

    const result = await response.json();

    if (result.status === 'success') {
      return NextResponse.json(result);
    } else {
      return NextResponse.json(result, { status: 500 });
    }
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ status: 'error', message: '서버 내부 오류가 발생했습니다.' }, { status: 500 });
  }
}
