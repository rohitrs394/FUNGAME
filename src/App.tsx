/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Game } from './components/Game';

export default function App() {
  return (
    <div className="min-h-screen bg-pink-100 flex items-center justify-center font-sans selection:bg-yellow-300 selection:text-black">
      {/* Background Decorative Elements */}
      <div className="fixed inset-0 pointer-events-none opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 bg-yellow-400 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-pink-400 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-blue-400 rounded-full blur-3xl animate-pulse delay-500" />
      </div>

      <main className="relative z-10 w-full">
        <Game />
      </main>
    </div>
  );
}

