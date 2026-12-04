const settings = {
    theme: 'dark',
    pageSize: 20,
};

type OurSetting = typeof settings;

type settingKeys = keyof OurSetting;

const myTheme: OurSetting['theme'] = settings.theme; // TypeScript infers the type as string
