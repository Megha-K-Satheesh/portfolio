import { animate, motion, useMotionValue } from 'framer-motion'
import { CheckCircle, ShoppingCart, Star } from 'lucide-react'
import { useEffect, useState } from 'react'

const EcommerceScene = () => {
    const [paymentVisible, setPaymentVisible] = useState(false)

    const price = useMotionValue(999)

    const [displayPrice, setDisplayPrice] = useState(999)

    useEffect(() => {
        const timer = setTimeout(() => {
            setPaymentVisible(true)
        }, 2000)

        return () => clearTimeout(timer)
    }, [])

    useEffect(() => {
        if (!paymentVisible) return

        const controls = animate(price, 1499, {
            duration: 1.2,
            ease: 'easeOut',
            onUpdate: (value) => {
                setDisplayPrice(Math.round(value))
            },
        })

        return () => controls.stop()
    }, [paymentVisible])

    return (
        <div
            className="relative h-[220px] w-full overflow-hidden rounded-xl"
            style={{
                background:
                    'linear-gradient(135deg, rgba(15,23,42,0.95), rgba(30,41,59,0.9))',
            }}
        >
            <div
                className="absolute inset-0 opacity-20"
                style={{
                    backgroundImage:
                        'linear-gradient(rgba(96,165,250,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(96,165,250,0.3) 1px, transparent 1px)',
                    backgroundSize: '32px 32px',
                }}
            />

            <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: 'easeInOut',
                }}
                className="absolute top-4 left-4 p-3 rounded-xl border w-36"
                style={{
                    background: 'rgba(15,23,42,0.9)',
                    borderColor: 'rgba(96,165,250,0.2)',
                }}
            >
                <div
                    className="h-14 rounded-lg mb-2 flex items-center justify-center"
                    style={{
                        background:
                            'linear-gradient(135deg, rgba(96,165,250,0.2), rgba(167,139,250,0.15))',
                    }}
                >
                    <ShoppingCart
                        size={22}
                        className="text-blue-400"
                    />
                </div>

                <div className="text-[10px] font-semibold text-white/70">
                    Buyora Product
                </div>

                <div className="text-sm font-bold text-white mt-1">
                    ₹{displayPrice}
                </div>

                <div className="flex gap-1 mt-1">
                    {[...Array(5)].map((_, index) => (
                        <Star
                            key={index}
                            size={8}
                            className="text-yellow-400 fill-yellow-400"
                        />
                    ))}
                </div>
            </motion.div>

            <motion.div
                animate={{ y: [0, 5, 0] }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                }}
                className="absolute top-6 right-3 p-3 rounded-xl border w-40"
                style={{
                    background: 'rgba(15,23,42,0.9)',
                    borderColor: 'rgba(167,139,250,0.2)',
                }}
            >
                <div className="text-[10px] font-bold text-white/60 uppercase mb-2">
                    Order Summary
                </div>

                <div className="space-y-2 text-[10px]">
                    <div className="flex justify-between">
                        <span className="text-white/50">
                            Payment
                        </span>

                        <span className="text-green-400">
                            Secure
                        </span>
                    </div>

                    <div className="flex justify-between">
                        <span className="text-white/50">
                            Delivery
                        </span>

                        <span className="text-white">
                            Fast
                        </span>
                    </div>

                    <div className="border-t border-white/10 pt-2 flex justify-between">
                        <span className="text-white font-bold">
                            Total
                        </span>

                        <span className="text-blue-400 font-bold">
                            ₹{displayPrice}
                        </span>
                    </div>
                </div>

                <button
                    className="w-full mt-3 py-1.5 rounded-lg text-[10px] font-bold text-white"
                    style={{
                        background:
                            'linear-gradient(135deg,#2563eb,#7c3aed)',
                    }}
                >
                    Razorpay Payment
                </button>
            </motion.div>

            <motion.div
                initial={{
                    opacity: 0,
                    scale: 0.5,
                }}
                animate={
                    paymentVisible
                        ? {
                              opacity: 1,
                              scale: 1,
                          }
                        : {}
                }
                transition={{
                    duration: 0.5,
                    type: 'spring',
                }}
                className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-1.5 rounded-full border text-[11px] font-bold"
                style={{
                    background: 'rgba(34,197,94,0.15)',
                    borderColor: 'rgba(34,197,94,0.4)',
                    color: '#4ade80',
                }}
            >
                <CheckCircle size={12} />
                Order Confirmed
            </motion.div>
        </div>
    )
}

export default EcommerceScene
