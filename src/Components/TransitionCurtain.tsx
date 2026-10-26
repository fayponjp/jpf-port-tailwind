export default function TransitionCurtain() {
    return (
        <div className='h-lvh w-full bg-gray-300 absolute z-1000 grid grid-cols-3 gap-0'>
            <div className='bg-violet-200 animate-slide-up'></div>
            <div className='bg-amber-100 animate-slide-down'></div>
            <div className='bg-orange-200 animate-slide-up-delay'></div>
        </div>
    )
}