# Host integration contract

| Field | Value |
| --- | --- |
| Saver ID | `ember-bed` |
| Repository | `jeremykenedy/ember-bed` |
| Package | `com.jeremykenedy.emberbed` |
| Dream | `com.jeremykenedy.emberbed/.EmberDreamService` |
| Settings | `com.jeremykenedy.emberbed/.SettingsActivity` |
| APK | `ember-bed.apk` |
| Checksum | `ember-bed.apk.sha256` |
| Preview | `res/drawable-nodpi/screensaver_preview.jpg` |
| Schema | `content://com.jeremykenedy.emberbed.settings/schema` |
| Values | `content://com.jeremykenedy.emberbed.settings/settings` |

Use [the 1.0.0 release](https://github.com/jeremykenedy/ember-bed/releases/tag/v1.0.0) and verify the APK against its checksum. The signing certificate SHA256 is `ec81d60438334d558199b266f69bd45693fd9da9971371880c94ec21c5220487`.

Query the provider for accepted values, then write one key at a time. Settings apply when the next preview or dream begins.

```sh
adb -s YOUR_TV_IP:5555 shell content query --uri content://com.jeremykenedy.emberbed.settings/schema
adb -s YOUR_TV_IP:5555 shell content update --uri content://com.jeremykenedy.emberbed.settings/settings --bind key:s:palette --bind value:s:copper
```

The provider exposes only visual preferences. Fire TV UI discovers the installed DreamService independently of its download catalog. For a new catalog pin, check the exact release size and digest, regenerate the preview from the reviewed scene, and verify selection, preview and Back on TV. The Toolkit registry uses the same ID, component and APK name.

The preview activity is `com.jeremykenedy.emberbed/.PreviewActivity`. API 23 is the minimum. The Apache-2.0 release APK has 82916 bytes. Its SHA-256 digest is `a05c33fd1d54d0c0f49a928a00624660178254fdd8f7e8aa3e119acb07d92da5`.
