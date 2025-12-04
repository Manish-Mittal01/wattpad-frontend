import { Outlet } from 'react-router';
import Header from '@/components/Header';

export default function MainLayout() {
    return (
        <div className="min-h-screen bg-white font-sans">
            <Header />
            <main>
                <Outlet />
            </main>
            {/* Footer placeholder */}
            <footer className="py-8 text-center text-gray-500 text-sm">
                <p>&copy; 2024 Wattpad Corp. All rights reserved.</p>
            </footer>
        </div>
    );
}
