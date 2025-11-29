import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const EventDetailScreen = () => {
    return (
        <View className="bg-white px-5 pt-4 pb-10 rounded-xl mt-2">
            {/* Görsel ve Lokasyon */}
            <View className="flex-row">
                <View className="w-28 h-28 bg-gray-300 rounded-3xl" />
                <View className="flex-1 ml-4 justify-center">
                    <View className="flex-row items-start mb-3">
                        <Ionicons name="location-outline" size={20} color="black" style={{ marginTop: 2 }} />
                        <Text className="ml-2 text-xs text-black leading-4 flex-1">
                            Lorem ipsum dolor sit amet consectetur.
                        </Text>
                    </View>
                    <View className="flex-row justify-between w-3/4">
                        <View className="flex-row items-center">
                            <Ionicons name="time-outline" size={18} color="black" />
                            <Text className="ml-1 text-xs font-medium">Text</Text>
                        </View>
                        <View className="flex-row items-center">
                            <Ionicons name="time-outline" size={18} color="black" />
                            <Text className="ml-1 text-xs font-medium">Text</Text>
                        </View>
                    </View>
                </View>
            </View>

            <Text className="text-3xl font-medium text-black mt-6 mb-4">CS GoatJam</Text>

            {/* Organizatör ve Sponsor */}
            <View className="flex-row justify-between items-start mb-4">
                <View className="flex-row items-center">
                    <View className="w-10 h-10 bg-gray-300 rounded-full mr-2" />
                    <View>
                        <Text className="text-sm font-bold text-black">Melike Baser</Text>
                        <Text className="text-[10px] text-gray-500">Lorem ipsum dolor sit</Text>
                    </View>
                </View>
                <View className="items-end">
                    <Text className="text-base font-normal text-black">Sponsored By</Text>
                    <Text className="text-red-600 text-lg font-bold">VODAFONE</Text>
                </View>
            </View>

            <Text className="text-sm text-black leading-5 mb-5">
                Lorem ipsum dolor sit amet consectetur adipiscing elit Ut et massa mi.
            </Text>

            <TouchableOpacity className="bg-[#757272] py-3 rounded-xl items-center mb-8">
                <Text className="text-white text-lg font-normal">Text</Text>
            </TouchableOpacity>

            {/* Alt Çerçeveli Alan */}
            <View className="border border-black rounded-2xl p-4">
                <View className="flex-row items-center mb-3">
                    <View className="w-10 h-10 bg-gray-300 rounded-full mr-2" />
                    <View>
                        <Text className="text-sm font-bold text-black">Melike Baser</Text>
                    </View>
                </View>
                <Text className="text-xs text-black leading-5 mb-4">
                    Detaylı açıklama metni buraya gelecek...
                </Text>
                <View className="flex-row h-32 w-full">
                    <View className="flex-[2] bg-gray-300 rounded-2xl mr-3" />
                    <View className="flex-1 bg-gray-300 rounded-2xl" />
                </View>
            </View>
        </View>
    );
};

export default EventDetailScreen;