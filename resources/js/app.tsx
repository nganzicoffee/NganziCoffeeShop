import { createInertiaApp } from '@inertiajs/react';
import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { initializeTheme } from '@/hooks/use-appearance';
import AppLayout from '@/layouts/app-layout';
import AuthLayout from '@/layouts/auth-layout';
import SettingsLayout from '@/layouts/settings/layout';
import ShopLayout from '@/layouts/shop/ShopLayout';

const appName = import.meta.env.VITE_APP_NAME || 'Nganzi Coffee';

void createInertiaApp({
    title: (title) => {
        if (!title) return appName;
        return title.toLowerCase().includes(appName.toLowerCase())
            ? title
            : `${title} — ${appName}`;
    },
    layout: (name) => {
        switch (true) {
            case name === 'design-system':
                return ShopLayout;
            case name === 'welcome':
            case name.startsWith('shop/'):
            case name === 'cart':
            case name === 'checkout':
            case name.startsWith('orders/'):
            case name === 'privacy':
                return null;
            case name.startsWith('auth/'):
                return AuthLayout;
            case name.startsWith('settings/'):
                return [AppLayout, SettingsLayout];
            case name.startsWith('admin/'):
                return AppLayout;
            default:
                return AppLayout;
        }
    },
    strictMode: true,
    withApp(app) {
        return (
            <TooltipProvider delayDuration={0}>
                {app}
                <Toaster />
            </TooltipProvider>
        );
    },
    progress: {
        color: '#F29520',
    },
});

initializeTheme();
