import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Oluşturduğun dosyaların yolunu buraya yaz
// Eğer components klasörünün içinde auth diye klasör açtıysan:
import LoginScreen from '@/components/profile/register/loginscreen';
import RegisterScreen from '@/components/profile/register/registerscreen';



export default function Index() {

    const [currentScreen, setCurrentScreen] = useState<'login' | 'register'>('login');

    return (
        <View style={{ flex: 1 }}>


            <SafeAreaView edges={['top']} className="bg-[#F2F2F2] z-50">
                <View className="flex-row justify-center space-x-4 pb-2">


                    <TouchableOpacity
                        onPress={() => setCurrentScreen('login')}
                        className={`px-6 py-2 rounded-full ${currentScreen === 'login' ? 'bg-black' : 'bg-gray-300'}`}
                    >
                        <Text className={`font-bold ${currentScreen === 'login' ? 'text-white' : 'text-gray-600'}`}>
                            Login
                        </Text>
                    </TouchableOpacity>

                    {/* Register Butonu */}
                    <TouchableOpacity
                        onPress={() => setCurrentScreen('register')}
                        className={`px-6 py-2 rounded-full ${currentScreen === 'register' ? 'bg-black' : 'bg-gray-300'}`}
                    >
                        <Text className={`font-bold ${currentScreen === 'register' ? 'text-white' : 'text-gray-600'}`}>
                            Register
                        </Text>
                    </TouchableOpacity>

                </View>
            </SafeAreaView>

            {/* SEÇİLEN EKRANI GÖSTERME ALANI */}
            <View style={{ flex: 1 }}>
                {currentScreen === 'login' ? (
                    <LoginScreen />
                ) : (
                    <RegisterScreen />
                )}
            </View>

        </View>
    );
}