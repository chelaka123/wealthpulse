import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getSessionUser } from '@/lib/auth';

export async function GET() {
  try {
    const session = await getSessionUser();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { id: session.id },
      select: {
        id: true,
        name: true,
        email: true,
        currency: true,
        currentSavings: true,
        targetEmergencyFund: true,
        avatarUrl: true,
        bio: true,
        jobTitle: true,
        githubUrl: true,
        linkedinUrl: true,
        twitterUrl: true,
        createdAt: true,
      },
    });

    return NextResponse.json({ user });
  } catch (error: any) {
    console.error('Fetch profile error:', error);
    return NextResponse.json({ error: 'Failed to fetch profile' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getSessionUser();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const {
      name,
      currency,
      currentSavings,
      targetEmergencyFund,
      avatarUrl,
      bio,
      jobTitle,
      githubUrl,
      linkedinUrl,
      twitterUrl,
    } = body;

    const updatedUser = await prisma.user.update({
      where: { id: session.id },
      data: {
        name: name !== undefined ? name.trim() : undefined,
        currency: currency !== undefined ? currency : undefined,
        currentSavings: currentSavings !== undefined ? parseFloat(currentSavings) : undefined,
        targetEmergencyFund: targetEmergencyFund !== undefined ? parseFloat(targetEmergencyFund) : undefined,
        avatarUrl: avatarUrl !== undefined ? avatarUrl : undefined,
        bio: bio !== undefined ? bio : undefined,
        jobTitle: jobTitle !== undefined ? jobTitle : undefined,
        githubUrl: githubUrl !== undefined ? githubUrl : undefined,
        linkedinUrl: linkedinUrl !== undefined ? linkedinUrl : undefined,
        twitterUrl: twitterUrl !== undefined ? twitterUrl : undefined,
      },
    });

    return NextResponse.json({ success: true, user: updatedUser });
  } catch (error: any) {
    console.error('Update profile error:', error);
    return NextResponse.json({ error: error.message || 'Failed to update profile' }, { status: 500 });
  }
}
