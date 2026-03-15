import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { colors } from '@theme/colors';
import { typography } from '@theme/typography';
import Input from '@components/common/Input';
import Button from '@components/common/Button';
import { loginThunk } from '@store/slices/authSlice';
import { AppDispatch, RootState } from '@store/index';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '@navigation/AuthNavigator';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

interface FormValues {
  email: string;
  password: string;
}

const LoginScreen: React.FC<Props> = ({ navigation }) => {
  const {
    control,
    handleSubmit,
    formState: { errors }
  } = useForm<FormValues>();

  const dispatch = useDispatch<AppDispatch>();
  const { loading, error } = useSelector((s: RootState) => s.auth);

  const onSubmit = (values: FormValues) => {
    dispatch(loginThunk({ email: values.email, password: values.password }));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome back</Text>
      <Text style={styles.subtitle}>Sign in to keep laughing together</Text>

      <Controller
        control={control}
        name="email"
        rules={{ required: 'Email is required' }}
        render={({ field: { value, onChange } }) => (
          <Input
            label="Email"
            keyboardType="email-address"
            autoCapitalize="none"
            value={value}
            onChangeText={onChange}
            error={errors.email?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="password"
        rules={{ required: 'Password is required', minLength: { value: 8, message: 'Min 8 characters' } }}
        render={({ field: { value, onChange } }) => (
          <Input
            label="Password"
            secureTextEntry
            value={value}
            onChangeText={onChange}
            error={errors.password?.message}
          />
        )}
      />

      {error && <Text style={styles.error}>{error}</Text>}

      <Button label="Continue" onPress={handleSubmit(onSubmit)} loading={loading} style={styles.button} />

      <TouchableOpacity onPress={() => navigation.navigate('Register')}>
        <Text style={styles.switchText}>
          New here? <Text style={styles.switchLink}>Create an account</Text>
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.stageWhite,
    paddingHorizontal: 24,
    paddingTop: 80
  },
  title: {
    fontFamily: typography.fonts.heading,
    fontSize: typography.sizes['2xl'],
    color: colors.midnight
  },
  subtitle: {
    marginTop: 4,
    fontFamily: typography.fonts.body,
    color: colors.gray[600]
  },
  button: {
    marginTop: 24
  },
  error: {
    marginTop: 8,
    color: colors.error
  },
  switchText: {
    marginTop: 16,
    textAlign: 'center',
    color: colors.gray[700]
  },
  switchLink: {
    color: colors.laughRed,
    fontFamily: typography.fonts.bodyMedium
  }
});

export default LoginScreen;

