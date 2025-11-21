import React, { useRef } from 'react';
import { motion, useScroll } from 'framer-motion';
import char1 from '../assets/characters/char1.jpg';
import char2 from '../assets/characters/char2.jpg';
import char3 from '../assets/characters/char3.jpg';
import char4 from '../assets/characters/char4.jpg';
import char5 from '../assets/characters/char5.jpg';

interface Character {
    id: number;
    name: string;
    role: string;
    age: string;
    description: string;
    image: string;
    color: string;
}

const characters: Character[] = [
    {
        id: 1,
        name: '란 팡마오',
        role: '카페 겟세마네',
        age: '40',
        description: 'sex_6 times in 1',
        image: char1,
        color: '#ff6b6b',
    },
    {
        id: 2,
        name: '박지원',
        role: '탐정',
        age: '26',
        description: 'sex_once a week',
        image: char2,
        color: '#4ecdc4',
    },
    {
        id: 3,
        name: '픽셀',
        role: '픽스-앤-데이터',
        age: '23',
        description: 'sex_one time',
        image: char3,
        color: '#45b7d1',
    },
    {
        id: 4,
        name: '아델',
        role: '흡혈귀',
        age: '??',
        description: 'sex_spider web there',
        image: char4,
        color: '#96ceb4',
    },
    {
        id: 5,
        name: '에코',
        role: '픽스-앤-데이터',
        age: '21',
        description: 'sex_never had it before',
        image: char5,
        color: '#ffeead',
    },
];

const CharacterCarousel: React.FC = () => {
    const targetRef = useRef<HTMLDivElement>(null);
    const { scrollXProgress } = useScroll({
        target: targetRef,
        axis: 'x',
    });

    return (
        <div ref={targetRef} className="relative h-screen w-full overflow-x-scroll snap-x snap-mandatory flex scrollbar-hide bg-black">
            {characters.map((char) => (
                <CharacterCard key={char.id} character={char} />
            ))}

            {/* Progress Bar */}
            <motion.div
                className="fixed bottom-0 left-0 right-0 h-2 bg-white origin-left z-50"
                style={{ scaleX: scrollXProgress }}
            />
        </div>
    );
};

const CharacterCard: React.FC<{ character: Character }> = ({ character }) => {
    return (
        <section className="relative h-screen min-w-full snap-center flex items-center justify-center overflow-hidden">
            {/* Background Image with Parallax-like effect or just full cover */}
            <div className="absolute inset-0 z-0">
                <img
                    src={character.image}
                    alt={character.name}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
            </div>

            {/* Content Overlay */}
            <div className="relative z-10 w-full max-w-7xl px-8 flex flex-col items-start justify-end h-full pb-24">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-white"
                >
                    <h2 className="text-2xl md:text-4xl font-bold uppercase tracking-wider mb-2 opacity-80">{character.role}</h2>
                    <h1 className="text-6xl md:text-9xl font-black uppercase tracking-tighter mb-4" style={{ textShadow: '0 10px 30px rgba(0,0,0,0.5)' }}>
                        {character.name}
                    </h1>

                    <div className="flex items-end gap-4 mt-8">
                        <div className="flex flex-col">
                            <span className="text-xl font-light opacity-70">AGE</span>
                            <span className="text-6xl font-bold">{character.age}</span>
                        </div>
                        <div className="h-16 w-[1px] bg-white/30 mx-4" />
                        <div className="flex flex-col justify-end pb-2">
                            <span className="text-xl font-medium tracking-widest uppercase">{character.description}</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default CharacterCarousel;
