import React from 'react';
import { View, Text } from 'react-native';

interface LeaderboardCardProps {
    eventName: string;
    description: string;
    itemCount?: number;
}

const LeaderboardCard: React.FC<LeaderboardCardProps> = ({
    eventName,
    description,
    itemCount = 5
}) => {
    const listItems = Array.from({ length: itemCount }, (_, i) => i + 1);

    return (
        <View className="w-full px-1">
            {/* ETKİNLİK BAŞLIĞI VE AÇIKLAMA */}
            <View className="items-center mb-6">
                <Text className="text-3xl font-bold text-black mb-3">
                    {eventName}
                </Text>
                <Text className="text-center text-xs text-black leading-4 px-2">
                    {description}
                </Text>
            </View>

            {/* LİSTE ELEMANLARI (Gri uzun çubuklar) */}
            <View>
                {listItems.map((item, index) => (
                    <View
                        key={index}
                        className="w-full h-20 bg-[#9CA3AF] rounded-2xl shadow-sm mb-8"
                    />
                ))}
            </View>
        </View>
    );
};

export default LeaderboardCard;
