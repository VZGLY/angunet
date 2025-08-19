import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';

const primeTheme = definePreset(Aura, {
  semantic: {
    primary: {
      50: '{indigo.50}',
      100: '{indigo.100}',
      200: '{indigo.200}',
      300: '{indigo.300}',
      400: '{indigo.400}',
      500: '{indigo.500}',
      600: '{indigo.600}',
      700: '{indigo.700}',
      800: '{indigo.800}',
      900: '{indigo.900}',
      950: '{indigo.950}'
    },
    colorScheme: {
      light: {
        surface: {
          0: '#ffffff',
          50: '{indigo.50}',
          100: '{indigo.100}',
          200: '{indigo.200}',
          300: '{indigo.300}',
          400: '{indigo.400}',
          500: '{indigo.500}',
          600: '{indigo.600}',
          700: '{indigo.700}',
          800: '{indigo.800}',
          900: '{indigo.900}',
          950: '{indigo.950}'
        }
      },
      dark: {
        surface: {
          0: '#18181b',
          50: '{indigo.900}',
          100: '{indigo.800}',
          200: '{indigo.700}',
          300: '{indigo.600}',
          400: '{indigo.500}',
          500: '{indigo.400}',
          600: '{indigo.300}',
          700: '{indigo.200}',
          800: '{indigo.100}',
          900: '{indigo.50}',
          950: '#ffffff'
        }
      }
    }
  }
});

export default primeTheme;
