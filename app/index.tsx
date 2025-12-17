import React, { useState } from 'react';
import { View, Text, SafeAreaView, StatusBar } from 'react-native';
import EncryptionForm from '@/component/EncryptionForm';

export default function Home() {
  const [encryptedData, setEncryptedData] = useState<string>('');

  const handleEncryption = (data: string) => {
    setEncryptedData(data);
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" />

      <View className="flex-1 px-5 bg-white">
        <Text className="text-[28px] font-bold text-gray-800 mb-8 text-center">
          Data Encryption
        </Text>

        <EncryptionForm onEncrypt={handleEncryption} />
      </View>
    </SafeAreaView>
  );
}
