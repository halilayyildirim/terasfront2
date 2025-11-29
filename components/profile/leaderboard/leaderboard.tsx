import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import LeaderboardCard from './LeaderboardCard';

const LeaderBoardScreen = () => {
    // Farklı etkinlikler için veri
    const leaderboards = [
        {
            id: 1,
            eventName: 'CS GoatJam',
            description: 'Lorem ipsum dolor sit amet consectetur adipiscing elit Ut et massa mi. Aliquam in hendrerit urna. Pellentesque sit amet'
        },
        {
            id: 2,
            eventName: 'Valorant Cup',
            description: 'Lorem ipsum dolor sit amet consectetur adipiscing elit. Pellentesque sit amet sapien fringilla mattis ligula.'
        },
        {
            id: 3,
            eventName: 'League of Legends',
            description: 'Lorem ipsum dolor sit amet consectetur adipiscing elit Ut et massa mi. Aliquam in hendrerit urna.'
        }
    ];

    return (
        <SafeAreaView className="flex-1 bg-[#F2F2F2]" edges={['top', 'left', 'right']}>
            <View className="flex-1">
                {/* SABİT HEADER KISMI */}
                <View className="px-5 pt-2">
                    {/* 1. HEADER: Başlık ve Bookmark İkonu */}
                    <View className="flex-row justify-between items-start mb-4">
                        <Text className="text-4xl font-normal text-black tracking-tight">
                            Leader Board
                        </Text>
                        <TouchableOpacity>
                            <Ionicons name="bookmark-outline" size={28} color="black" />
                        </TouchableOpacity>
                    </View>

                    {/* 2. ARAMA VE FİLTRE ALANI */}
                    <View className="flex-row items-end mb-6">
                        {/* Sol: Büyük Gri Arama Kutusu */}
                        <View className="flex-1 h-14 bg-[#757575] rounded-xl mr-3" />

                        {/* Sağ: Kategori Filtresi */}
                        <View>
                            <Text className="text-xs text-black mb-1 ml-1">Kategori</Text>
                            <TouchableOpacity className="bg-[#F2F2F2] border border-gray-300 rounded-xl px-6 h-9 justify-center items-center shadow-sm">
                                <Text className="text-black text-sm">Tumu</Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* 3. ÜSTTEKİ 3 KUTU (Top Stats) */}
                    <View className="flex-row justify-between mb-8">
                        <View className="w-[31%] h-20 bg-[#9CA3AF] rounded-2xl" />
                        <View className="w-[31%] h-20 bg-[#9CA3AF] rounded-2xl" />
                        <View className="w-[31%] h-20 bg-[#9CA3AF] rounded-2xl" />
                    </View>
                </View>

                {/* YATAY KAYDIRMALI LEADERBOARD KARTLARI */}
                <ScrollView
                    horizontal
                    pagingEnabled
                    showsHorizontalScrollIndicator={false}
                    className="flex-1"
                    contentContainerStyle={{ paddingHorizontal: 20 }}
                >
                    {leaderboards.map((board) => (
                        <View key={board.id} style={{ width: 350 }}>
                            <LeaderboardCard
                                eventName={board.eventName}
                                description={board.description}
                            />
                        </View>
                    ))}
                </ScrollView>
            </View>
        </SafeAreaView>
    );
};

export default LeaderBoardScreen;