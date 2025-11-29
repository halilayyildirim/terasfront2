import React, { useState, useEffect } from 'react';
import { View, Text, Modal, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { Ionicons } from '@expo/vector-icons';

interface QRScannerModalProps {
    isVisible: boolean;
    onClose: () => void;
    onScanSuccess?: (data: string) => void;
}

const QRScannerModal = ({ isVisible, onClose, onScanSuccess }: QRScannerModalProps) => {
    const [permission, requestPermission] = useCameraPermissions();
    const [scanned, setScanned] = useState(false);

    // Modal açıldığında izin kontrolü
    useEffect(() => {
        if (isVisible && !permission?.granted) {
            requestPermission();
        }
    }, [isVisible]);

    const handleBarCodeScanned = ({ type, data }: { type: string; data: string }) => {
        setScanned(true);

        // Başarılı tarama bildirimi
        Alert.alert(
            'QR Kod Tarandı!',
            `Veri: ${data}`,
            [
                {
                    text: 'Tamam',
                    onPress: () => {
                        if (onScanSuccess) {
                            onScanSuccess(data);
                        }
                        handleClose();
                    }
                }
            ]
        );
    };

    const handleClose = () => {
        setScanned(false);
        onClose();
    };

    // İzin verilmemişse
    if (!permission?.granted && isVisible) {
        return (
            <Modal
                animationType="slide"
                transparent={false}
                visible={isVisible}
                onRequestClose={handleClose}
            >
                <View className="flex-1 justify-center items-center bg-black">
                    <Ionicons name="camera-outline" size={80} color="white" />
                    <Text className="text-white text-xl mt-6 mb-4 text-center px-8">
                        Kamera İzni Gerekli
                    </Text>
                    <Text className="text-gray-400 text-center px-8 mb-8">
                        QR kod taramak için kamera erişimine izin vermeniz gerekiyor.
                    </Text>

                    <TouchableOpacity
                        className="bg-blue-500 px-8 py-3 rounded-xl mb-4"
                        onPress={requestPermission}
                    >
                        <Text className="text-white font-bold">İzin Ver</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        className="bg-gray-700 px-8 py-3 rounded-xl"
                        onPress={handleClose}
                    >
                        <Text className="text-white font-bold">Kapat</Text>
                    </TouchableOpacity>
                </View>
            </Modal>
        );
    }

    return (
        <Modal
            animationType="slide"
            transparent={false}
            visible={isVisible}
            onRequestClose={handleClose}
        >
            <View className="flex-1 bg-black">
                {/* Kamera Görünümü */}
                <CameraView
                    style={StyleSheet.absoluteFillObject}
                    facing="back"
                    onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
                    barcodeScannerSettings={{
                        barcodeTypes: ['qr'],
                    }}
                />

                {/* Üst Başlık ve Kapat Butonu */}
                <View className="absolute top-0 left-0 right-0 pt-12 pb-6 px-6 bg-black/50">
                    <View className="flex-row justify-between items-center">
                        <Text className="text-white text-xl font-bold">QR Kod Tara</Text>
                        <TouchableOpacity
                            onPress={handleClose}
                            className="bg-white/20 p-2 rounded-full"
                        >
                            <Ionicons name="close" size={28} color="white" />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Tarama Çerçevesi */}
                <View className="flex-1 justify-center items-center">
                    <View className="w-64 h-64 border-4 border-white rounded-3xl opacity-50" />
                    <Text className="text-white text-center mt-8 px-8">
                        QR kodu çerçeve içine yerleştirin
                    </Text>
                </View>

                {/* Alt Bilgi */}
                <View className="absolute bottom-0 left-0 right-0 pb-12 px-6 bg-black/50">
                    <Text className="text-white/70 text-center text-sm">
                        QR kod otomatik olarak taranacaktır
                    </Text>
                </View>
            </View>
        </Modal>
    );
};

export default QRScannerModal;
