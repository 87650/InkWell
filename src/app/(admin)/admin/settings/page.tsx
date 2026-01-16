import { getRlsPrisma } from '@/lib/prisma';
import { auth } from '@/lib/auth';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export default async function SettingsPage() {
  const session = await auth();
  const prisma = getRlsPrisma(session?.user as any);

  const settings = await prisma.settings.findFirst();


  const user = await prisma.user.findFirst(); // For profile settings

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-gray-500">Manage your blog and profile settings.</p>
      </div>

      <div className="space-y-8">
        <Card>
          <h2 className="text-lg font-bold mb-6">Blog Settings</h2>
          <form className="space-y-4">
            <Input
              label="Blog Name"
              defaultValue={settings?.blogName}
              placeholder="InkWell Blog"
            />
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700">Blog Description</label>
              <textarea
                className="flex min-h-[100px] w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
                defaultValue={settings?.blogDescription}
                placeholder="A personal blog..."
              />
            </div>
            <Input
              label="Posts Per Page"
              type="number"
              defaultValue={settings?.postsPerPage || 10}
            />
            <Button className="gap-2">
              <Save className="h-4 w-4" /> Save Blog Settings
            </Button>
          </form>
        </Card>

        <Card>
          <h2 className="text-lg font-bold mb-6">Profile Settings</h2>
          <form className="space-y-4">
            <Input
              label="Name"
              defaultValue={user?.name}
            />
            <Input
              label="Email"
              defaultValue={user?.email}
              disabled
            />
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700">Bio</label>
              <textarea
                className="flex min-h-[100px] w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
                defaultValue={user?.bio || ''}
              />
            </div>
            <Button className="gap-2">
              <Save className="h-4 w-4" /> Update Profile
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}
