import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
// EĞER EventDetailScreen components klasöründe ise bir üst klasöre çıkıp import et:
import EventDetailScreen from './EventDetailScreen';

// Sponsor Kart Bileşeni (Burada tanımlı, dışarıdan aramaya gerek yok)
const SponsorCard = ({ title, bgColor, description, benefits }: any) => {
    return (
        <View style={{ backgroundColor: bgColor }} className="rounded-3xl p-6 mb-4 shadow-sm">
            <Text className="text-2xl font-normal text-center text-black mb-5 tracking-wide">{title}</Text>
            <View className="flex-row items-start mb-4">
                <MaterialCommunityIcons name="diamond-stone" size={20} color="black" style={{ marginTop: 2 }} />
                <Text className="ml-3 text-black text-sm leading-5 flex-1 font-medium opacity-80">{description}</Text>
            </View>
            <View className="space-y-3">
                {benefits.map((item: string, index: number) => (
                    <View key={index} className="flex-row items-center">
                        <MaterialCommunityIcons name="arrow-right" size={18} color="black" />
                        <Text className="ml-3 text-black text-sm font-medium opacity-80">{item}</Text>
                    </View>
                ))}
            </View>
        </View>
    );
};

const ProfileBottom = () => {
    const [activeTab, setActiveTab] = useState<'sponsors' | 'events'>('sponsors');

    const desc = "Lorem ipsum dolor sit amet consectetur adipiscing elit.";
    const benefits = ["Lorem ipsum dolor sit amet", "Lorem ipsum dolor sit amet"];

    return (
        <View className="px-5 pb-10">
            {/* Butonlar */}
            <View className="flex-row justify-between mb-6">
                <TouchableOpacity
                    onPress={() => setActiveTab('sponsors')}
                    className={`h-16 w-[48%] rounded-xl justify-center items-center ${activeTab === 'sponsors' ? 'bg-black' : 'bg-gray-300'}`}
                >
                    <Text className={`font-bold text-lg ${activeTab === 'sponsors' ? 'text-white' : 'text-gray-600'}`}>Sponsorluk</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={() => setActiveTab('events')}
                    className={`h-16 w-[48%] rounded-xl justify-center items-center ${activeTab === 'events' ? 'bg-black' : 'bg-gray-300'}`}
                >
                    <Text className={`font-bold text-lg ${activeTab === 'events' ? 'text-white' : 'text-gray-600'}`}>Etkinlik Detayı</Text>
                </TouchableOpacity>
            </View>

            {/* İçerik */}
            {activeTab === 'sponsors' ? (
                <View>
                    <SponsorCard title="Gold Sponsor" bgColor="#D5CFC2" description={desc} benefits={[...benefits, "Extra benefit"]} />
                    <SponsorCard title="Silver Sponsor" bgColor="#E6E4E2" description={desc} benefits={benefits} />
                    <SponsorCard title="Bronze Sponsor" bgColor="#A69689" description={desc} benefits={benefits} />
                </View>
            ) : (
                <EventDetailScreen />
            )}
        </View>
    );
};
export default ProfileBottom;