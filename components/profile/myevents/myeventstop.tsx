import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const MyEventsTop = () => {
    // Seçili kategori state'i
    const [category, setCategory] = useState('Tümü');

    // Menü açık mı kapalı mı?
    const [isOpen, setIsOpen] = useState(false);

    // Menü seçenekleri (Kafama göre 5+1 tane ekledim)
    const categories = [
        "Tümü",
        "Konser",
        "Tiyatro",
        "Spor",
        "Teknoloji",
        "Atölye"
    ];

    const handleSelect = (item: string) => {
        setCategory(item);
        setIsOpen(false); // Seçim yapınca menüyü kapat
    };

    return (
        // z-index veriyoruz ki açılan menü diğer elemanların altında kalmasın
        <View className="bg-[#F2F2F2] px-5 pt-10 pb-2 z-50 relative">

            {/* 1. SATIR: Başlık ve Bookmark */}
            <View className="flex-row justify-between items-center mb-6">
                <Text className="text-5xl font-normal text-black tracking-tight">
                    My Events
                </Text>
                <TouchableOpacity>
                    <Ionicons name="bookmark-outline" size={28} color="black" />
                </TouchableOpacity>
            </View>

            {/* 2. SATIR: Kategori ve Dropdown */}
            <View className="flex-row justify-between items-center mb-4 z-50">
                {/* Sol: Kategori Yazısı */}
                <View className="h-10 justify-center">
                    <Text className="text-sm text-black font-medium">Kategori</Text>
                </View>

                {/* Sağ: Dropdown Alanı (Relative Container) */}
                <View className="relative z-50">

                    {/* Ana Buton */}
                    <TouchableOpacity
                        className="bg-[#F2F2F2] border border-gray-300 rounded-xl px-4 h-10 flex-row justify-between items-center shadow-sm w-36"
                        onPress={() => setIsOpen(!isOpen)}
                        activeOpacity={0.8}
                    >
                        <Text className="text-black text-sm font-medium">{category}</Text>
                        <Ionicons
                            name={isOpen ? "chevron-up" : "chevron-down"}
                            size={16}
                            color="gray"
                        />
                    </TouchableOpacity>

                    {/* --- AÇILIR MENÜ LİSTESİ --- */}
                    {isOpen && (
                        <View className="absolute top-12 right-0 w-36 bg-white border border-gray-200 rounded-xl shadow-lg z-50 overflow-hidden">
                            {categories.map((item, index) => (
                                <TouchableOpacity
                                    key={index}
                                    className={`px-4 py-3 border-b border-gray-100 ${item === category ? 'bg-gray-100' : ''}`}
                                    onPress={() => handleSelect(item)}
                                >
                                    <Text className={`text-sm ${item === category ? 'font-bold text-black' : 'text-gray-600'}`}>
                                        {item}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    )}
                </View>
            </View>

            {/* 3. SATIR: Alt Çizgi */}
            {/* z-index'i düşük tutuyoruz ki menü bunun üstüne çıkabilsin */}
            <View className="h-[1px] bg-gray-300 w-full mt-2 -z-10" />

        </View>
    );
};

export default MyEventsTop;