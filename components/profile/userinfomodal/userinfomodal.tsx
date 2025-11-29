import React, { useState } from 'react';
import { View, Text, Modal, TouchableOpacity, TextInput, ScrollView, TouchableWithoutFeedback } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface UserInfoModalProps {
    isVisible: boolean;
    onClose: () => void;
}

const UserInfoModal = ({ isVisible, onClose }: UserInfoModalProps) => {

    const [illness, setIllness] = useState('');
    const [playedBefore, setPlayedBefore] = useState<'yes' | 'no' | null>(null);
    const [position, setPosition] = useState('Seçim Yapın');
    const [isDropdownOpen, setDropdownOpen] = useState(false);
    const [note, setNote] = useState('');

    const positions = ['Forvet', 'Orta saha', 'Kaleci', 'Defans', 'Farketmez'];

    return (
        <Modal
            animationType="slide"
            transparent={true}
            visible={isVisible}
            onRequestClose={onClose}
        >

            <View className="flex-1 justify-end bg-black/50">


                <View className="bg-white h-[85%] rounded-t-[30px] p-6 shadow-2xl">


                    <Text className="text-2xl text-center text-black font-normal mb-8">
                        Kullanıcı Bilgileri
                    </Text>

                    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>


                        <View className="mb-6">
                            <View className="flex-row items-center mb-2">
                                <Ionicons name="medical-outline" size={18} color="#FFD700" style={{ marginRight: 8 }} />
                                <Text className="text-base text-black font-medium">Herhangi bir hastalığın var mı?</Text>
                            </View>
                            <TextInput
                                className="bg-[#F0F0F5] rounded-xl px-4 py-3 text-black"
                                placeholder="Yazı Yazabilirsin ..."
                                value={illness}
                                onChangeText={setIllness}
                            />
                        </View>


                        <View className="mb-6">
                            <Text className="text-base text-black font-medium mb-3">
                                Daha önce hiç halısahada oynadın mı?
                            </Text>
                            <View className="flex-row space-x-10 justify-center">

                                {/* Evet Seçeneği */}
                                <TouchableOpacity
                                    className="flex-row items-center"
                                    onPress={() => setPlayedBefore('yes')}
                                >
                                    <Ionicons
                                        name={playedBefore === 'yes' ? "radio-button-on" : "radio-button-off"}
                                        size={24}
                                        color="#c1c2c5ff"
                                    />
                                    <Text className="ml-2 text-lg text-black">Evet</Text>
                                </TouchableOpacity>


                                <TouchableOpacity
                                    className="flex-row items-center"
                                    onPress={() => setPlayedBefore('no')}
                                >
                                    <Ionicons
                                        name={playedBefore === 'no' ? "radio-button-on" : "radio-button-off"}
                                        size={24}
                                        color="#a7a9adff"
                                    />
                                    <Text className="ml-2 text-lg text-black">Hayır</Text>
                                </TouchableOpacity>
                            </View>
                        </View>


                        <View className="mb-6 items-center">
                            <Text className="text-base text-black font-medium mb-3 self-start">
                                Oynamak istediğiniz mevki nedir?
                            </Text>

                            <TouchableOpacity
                                className="bg-[#EBEBEB] w-48 py-2 px-4 rounded-xl flex-row justify-between items-center border border-gray-300"
                                onPress={() => setDropdownOpen(!isDropdownOpen)}
                            >
                                <Text className="text-black text-xs font-bold">{position}</Text>
                                <Ionicons name="caret-forward" size={16} color="#555" />
                            </TouchableOpacity>

                            {/* Açılır Liste */}
                            {isDropdownOpen && (
                                <View className="bg-[#EBEBEB] w-48 mt-2 rounded-xl p-2 shadow-sm border border-gray-200">
                                    {positions.map((pos, index) => (
                                        <TouchableOpacity
                                            key={index}
                                            className="py-1.5 px-2 border-b border-gray-300 last:border-0"
                                            onPress={() => {
                                                setPosition(pos);
                                                setDropdownOpen(false);
                                            }}
                                        >
                                            <Text className="text-black text-xs">{pos}</Text>
                                        </TouchableOpacity>
                                    ))}
                                </View>
                            )}
                        </View>

                        {/* 4. TEXTAREA: Eklemek istedikleriniz */}
                        <View className="mb-8">
                            <Text className="text-base text-black font-medium mb-2">
                                Eklemek istediğiniz bir şey var mı?
                            </Text>
                            <TextInput
                                className="bg-[#F0F0F5] rounded-xl px-4 py-3 text-black h-32 text-start"
                                placeholder="Mesaj alanı ..."
                                multiline={true}
                                textAlignVertical="top"
                                value={note}
                                onChangeText={setNote}
                            />
                        </View>

                        {/* 5. BUTONLAR */}
                        <View className="flex-row justify-between space-x-4">

                            {/* İptal Et */}
                            <TouchableOpacity
                                className="flex-1 border border-red-500 rounded-2xl py-3 flex-row justify-center items-center bg-white"
                                onPress={onClose}
                            >
                                <Text className="text-red-500 text-base font-medium mr-2">İptal Et</Text>
                                <Ionicons name="chevron-forward" size={20} color="#eb4e4eff" />
                            </TouchableOpacity>

                            {/* Kayıt Ol */}
                            <TouchableOpacity
                                className="flex-1 border border-blue-500 rounded-2xl py-3 flex-row justify-center items-center bg-white"
                                onPress={() => {
                                    console.log("Kayıt verileri:", { illness, playedBefore, position, note });
                                    onClose();
                                }}
                            >
                                <Text className="text-blue-500 text-base font-medium mr-2">Kayıt Ol</Text>
                                <Ionicons name="chevron-forward" size={20} color="#b1b4b9ff" />
                            </TouchableOpacity>

                        </View>

                    </ScrollView>
                </View>
            </View>
        </Modal>
    );
};

export default UserInfoModal;