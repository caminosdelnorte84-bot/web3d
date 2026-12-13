import React, { useState } from 'react';

interface AccountModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AccountModal: React.FC<AccountModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'login' | 'orders'>('login');
  const [email, setEmail] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsLoggedIn(true);
      setActiveTab('orders');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
      />

      <div className="relative bg-[#1F242D] border border-[#3A4356] rounded-2xl w-full max-w-md overflow-hidden shadow-2xl z-10">
        {/* Header */}
        <div className="p-5 bg-[#161920] border-b border-[#262C38] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#7df4ff] text-[22px]">account_circle</span>
            <h2 className="text-base font-bold text-white font-['Space_Grotesk']">
              Portal de Clientes Cstore.3d
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-[#94A3B8] hover:text-white rounded-lg hover:bg-[#282E3A] transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Tab switcher */}
        <div className="flex border-b border-[#262C38] bg-[#1a1c1f]">
          <button
            onClick={() => setActiveTab('login')}
            className={`flex-1 py-2.5 text-xs font-semibold text-center border-b-2 transition-colors cursor-pointer ${
              activeTab === 'login'
                ? 'border-[#ff5355] text-white bg-[#1F242D]'
                : 'border-transparent text-[#94A3B8] hover:text-white'
            }`}
          >
            {isLoggedIn ? 'Mi Perfil' : 'Iniciar Sesión'}
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`flex-1 py-2.5 text-xs font-semibold text-center border-b-2 transition-colors cursor-pointer ${
              activeTab === 'orders'
                ? 'border-[#ff5355] text-white bg-[#1F242D]'
                : 'border-transparent text-[#94A3B8] hover:text-white'
            }`}
          >
            Mis Pedidos (2)
          </button>
        </div>

        <div className="p-6">
          {activeTab === 'login' && !isLoggedIn && (
            <form onSubmit={handleLogin} className="space-y-4">
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                Ingresá con tu correo electrónico para hacer seguimiento de tus impresiones en curso y ver tu historial.
              </p>
              <div>
                <label className="text-[11px] font-semibold text-[#94A3B8] block mb-1">
                  Correo Electrónico
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ejemplo@correo.com"
                  className="w-full h-10 px-3 bg-[#161920] border border-[#3A4356] rounded-lg text-xs text-white placeholder:text-[#64748B] focus:outline-none focus:ring-1 focus:ring-[#ff5355]"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 bg-[#ff5355] hover:bg-[#ff3b3e] text-white font-bold text-xs rounded-xl transition-colors cursor-pointer font-['Space_Grotesk']"
              >
                Ingresar a Mi Cuenta
              </button>
            </form>
          )}

          {activeTab === 'login' && isLoggedIn && (
            <div className="space-y-4 text-xs">
              <div className="flex items-center gap-3 p-3 bg-[#161920] rounded-xl border border-[#262C38]">
                <div className="w-10 h-10 rounded-full bg-[#ff5355] flex items-center justify-center text-white font-bold text-sm">
                  {email[0]?.toUpperCase() || 'U'}
                </div>
                <div>
                  <span className="text-white font-bold block">{email}</span>
                  <span className="text-[#00E599] text-[11px]">Cliente Verificado Club Cstore</span>
                </div>
              </div>
              <div className="p-3 bg-[#161920] rounded-xl border border-[#262C38] space-y-2">
                <span className="text-[11px] font-bold text-white uppercase tracking-wider block">
                  Beneficios Activos:
                </span>
                <p className="text-[#94A3B8]">· 15% OFF en transferencias directas</p>
                <p className="text-[#94A3B8]">· Acceso prioritario a Drops de Figuras Gigantes</p>
              </div>
              <button
                onClick={() => setIsLoggedIn(false)}
                className="w-full py-2 bg-[#282E3A] hover:bg-[#333538] text-[#ff5355] font-semibold text-xs rounded-lg transition-colors cursor-pointer"
              >
                Cerrar Sesión
              </button>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="space-y-3">
              {/* Order 1 */}
              <div className="p-3.5 bg-[#161920] rounded-xl border border-[#262C38] space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white font-['Space_Grotesk']">#CST-849201</span>
                  <span className="text-[10px] font-bold text-[#00E599] bg-[#00E599]/10 px-2 py-0.5 rounded">
                    EN PRODUCCIÓN FDM
                  </span>
                </div>
                <p className="text-[#94A3B8]">1x Mate 3D Luffy Gear 5 + 1x Soporte Stitch</p>
                <div className="flex justify-between items-center text-[11px] text-[#64748B] pt-1 border-t border-[#262C38]">
                  <span>Fecha: Ayer</span>
                  <span className="text-white font-semibold font-['Space_Grotesk']">$46.500,00</span>
                </div>
              </div>

              {/* Order 2 */}
              <div className="p-3.5 bg-[#161920] rounded-xl border border-[#262C38] space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white font-['Space_Grotesk']">#CST-738192</span>
                  <span className="text-[10px] font-bold text-[#7df4ff] bg-[#7df4ff]/10 px-2 py-0.5 rounded">
                    ENTREGADO
                  </span>
                </div>
                <p className="text-[#94A3B8]">1x Figura Chimuelo Colección</p>
                <div className="flex justify-between items-center text-[11px] text-[#64748B] pt-1 border-t border-[#262C38]">
                  <span>Fecha: 15 Sep</span>
                  <span className="text-white font-semibold font-['Space_Grotesk']">$10.500,00</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
